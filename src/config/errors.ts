/* ─── Error page content — bird-themed humor for every HTTP mishap ─── */

export interface ErrorPageContent {
  readonly code: number;
  readonly title: string;
  readonly subtitle: string;
  readonly birdQuote: string;
  readonly birdMood: "confused" | "crashed" | "scared" | "angry" | "dizzy";
}

export const ERROR_CONTENT: Record<number, ErrorPageContent> = {
  404: {
    code: 404,
    title: "Nest Not Found!",
    subtitle:
      "Our birds searched every branch, tree, and rooftop — but this page has flown the coop.",
    birdQuote: '"I swear the nest was right here yesterday…" — Chief Bird',
    birdMood: "confused",
  },
  422: {
    code: 422,
    title: "Unprocessable Birdseed!",
    subtitle:
      "Our birds tried to digest this request, but it just didn't go down right. Bad seeds happen.",
    birdQuote: '"That birdseed tasted like a 500 error…" — Junior Bird',
    birdMood: "dizzy",
  },
  403: {
    code: 403,
    title: "No Birds Allowed!",
    subtitle:
      "This nest is strictly off-limits. Even our most daring pigeon won't fly past the velvet rope.",
    birdQuote: '"VIP nest. Very Important Pigeons only." — Bouncer Bird',
    birdMood: "angry",
  },
  500: {
    code: 500,
    title: "Flock Malfunction!",
    subtitle:
      "Our birds crashed into the server room. Feathers everywhere. The cleanup crew is on it.",
    birdQuote: '"Who put a window there?!" — Reckless Bird',
    birdMood: "crashed",
  },
  502: {
    code: 502,
    title: "Bad Gateway Nest!",
    subtitle:
      "The birdhouse gateway is jammed. Our carrier pigeons can't get through. Please hold tight.",
    birdQuote: '"The door is stuck again, Karen." — Maintenance Bird',
    birdMood: "scared",
  },
  503: {
    code: 503,
    title: "Birds on Break!",
    subtitle:
      "The entire flock went south for a quick migration. They'll be back in a moment. Probably.",
    birdQuote: '"BRB — Beach, Relaxation, Birds." — Vacation Bird',
    birdMood: "confused",
  },
} as const;

/** Fallback for unknown error codes */
export const DEFAULT_ERROR_CONTENT: ErrorPageContent = {
  code: 0,
  title: "Something Went Fowl!",
  subtitle:
    "An unexpected error ruffled our feathers. Our best birds are investigating the situation.",
  birdQuote: '"Nobody panic! OK maybe panic a little." — Anxious Bird',
  birdMood: "dizzy",
};

/** Get error content by status code, falling back to a generic bird pun */
export function getErrorContent(code: number): ErrorPageContent {
  return ERROR_CONTENT[code] ?? { ...DEFAULT_ERROR_CONTENT, code };
}
