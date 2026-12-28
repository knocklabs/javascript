export const isValidHttpUrl = (input: string) => {
  let url;

  try {
    url = new URL(input);
  } catch (_) {
    return false;
  }

  return url.protocol === "http:" || url.protocol === "https:";
};

// Matches paths within the current site: "/path", "./path", "../path", "?query"
// and "#hash". A bare word such as "billing" is left out, since it's more likely
// to be a typo or a placeholder than a link.
const RELATIVE_URL_PATTERN = /^(\/|\.{1,2}\/|\?|#)/;

export const isNavigableUrl = (input: string) =>
  RELATIVE_URL_PATTERN.test(input) || isValidHttpUrl(input);

export const maybeNavigateToUrlWithDelay = (
  url: string,
  delay: number = 200,
) => {
  if (!window?.location) return;
  if (!isNavigableUrl(url)) return;

  setTimeout(() => window.location.assign(url), delay);
};
