import "@testing-library/jest-dom";

// In jsdom, static image imports resolve to stubbed strings, so next/image's
// `placeholder="blur"` (which needs a real blurDataURL) throws. Render a plain
// <img> that forwards just `src` and `alt` for assertions.
jest.mock("next/image", () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const React = require("react");
  function NextImageMock(props: { src: string | { src: string }; alt?: string }) {
    const { src, alt } = props;
    const resolvedSrc = typeof src === "object" && src !== null ? src.src : src;
    return React.createElement("img", { src: resolvedSrc, alt: alt ?? "" });
  }
  return { __esModule: true, default: NextImageMock };
});
