#!/usr/bin/env python3
"""Link audit for the live site. Standard library only, read-only.

Crawls every page in sitemap.xml, collects each http(s) link once, and checks it
(HEAD, then GET if HEAD is refused). Exit code 1 when a link is dead.

- Dead (fails the run): DNS error, timeout, 404, 410, 5xx, on any host.
- Bot block (warning only): 401, 403, 405, 429, 999 from a site outside our own hosts.
- A link must end at an HTTP 2xx status (200, 204 ...) after redirects.

Usage: python3 scripts/link-audit.py [https://www.coldbirds.com]
"""
import concurrent.futures as cf
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

BASE = (sys.argv[1] if len(sys.argv) > 1 else "https://www.coldbirds.com").rstrip("/")
UA = {"User-Agent": "Mozilla/5.0 (compatible; coldbirds-link-audit)"}
OWN_HOSTS = {"coldbirds.com", "www.coldbirds.com", "sequencer.coldbirds.com"}
BOT_BLOCK = {401, 403, 405, 429, 999}
SAFE_URL = re.compile(r"https?://[\x21-\x7e]+")  # printable ASCII only: no spaces, newlines or control characters
SKIP_SUFFIXES = (".css", ".js", ".ico", ".png", ".webp", ".svg", ".jpg", ".jpeg", ".woff2", ".xml")


def fetch(url, method="GET", timeout=25):
    req = urllib.request.Request(url, headers=UA, method=method)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            body = resp.read().decode("utf-8", "ignore") if method == "GET" else ""
            return resp.status, body
    except urllib.error.HTTPError as err:
        return err.code, ""
    except Exception:  # DNS failure, timeout, TLS error
        return 0, ""


def page_links(page):
    status, html = fetch(page)
    links = []
    if status == 200:
        for href in re.findall(r'href=["\']([^"\'#\s]+)["\']', html):
            href = href.replace("&amp;", "&").strip()
            if href.startswith("//"):
                href = "https:" + href
            elif href.startswith("/"):
                href = BASE + href
            if SAFE_URL.fullmatch(href) and "/_next/" not in href and not href.split("?")[0].endswith(SKIP_SUFFIXES):
                links.append(href)
    return page, status, links


def check_once(url):
    status, _ = fetch(url, "HEAD")
    if status == 0 or status in BOT_BLOCK or status in (400, 404):
        status, _ = fetch(url, "GET")
    return status


def check(url):
    status = check_once(url)
    if status == 0 or status >= 500:  # DNS blip, timeout or server hiccup: try once more
        time.sleep(3)
        status = check_once(url)
    return url, status


def show(url):
    """Safe to print in a log or a markdown summary: inline code, no backticks, no angle brackets."""
    return "`" + re.sub(r"[`<>|]", "", url) + "`"


def main():
    sm_status, sitemap = fetch(BASE + "/sitemap.xml")
    pages = re.findall(r"<loc>([^<]+)</loc>", sitemap) if sm_status == 200 else [BASE + "/"]
    if sm_status != 200:
        print(f"::warning::sitemap.xml returned {sm_status}; checking the home page only")

    found, bad_pages = {}, []
    with cf.ThreadPoolExecutor(6) as ex:
        for page, status, links in ex.map(page_links, pages):
            if status != 200:
                bad_pages.append((status, page))
            for link in links:
                found.setdefault(link, set()).add(page)

    dead, blocked = [], []
    with cf.ThreadPoolExecutor(8) as ex:
        for url, status in ex.map(check, sorted(found)):
            if 200 <= status < 300:
                continue
            own = urllib.parse.urlparse(url).netloc in OWN_HOSTS
            (blocked if status in BOT_BLOCK and not own else dead).append((status, url, sorted(found[url])))

    lines = [
        "## Link check",
        f"Pages crawled: {len(pages)}. Unique links checked: {len(found)}. "
        f"Dead: {len(dead) + len(bad_pages)}. Blocked for bots (warning): {len(blocked)}.",
    ]
    for status, page in bad_pages:
        lines.append(f"- PAGE {status or 'no response'}: {show(page)}")
    for status, url, on in dead:
        lines.append(f"- DEAD {status or 'no response'}: {show(url)} (on {len(on)} pages, e.g. {show(on[0])})")
    for status, url, on in blocked:
        lines.append(f"- warning {status}: {show(url)} (outside site blocks bots; open it by hand)")
    report = "\n".join(lines)
    print(report)

    summary = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary:
        with open(summary, "a", encoding="utf-8") as fh:
            fh.write(report + "\n")

    return 1 if dead or bad_pages else 0


if __name__ == "__main__":
    sys.exit(main())
