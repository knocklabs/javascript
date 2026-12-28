import { describe, expect, test, vi } from "vitest";

import {
  isNavigableUrl,
  isValidHttpUrl,
  maybeNavigateToUrlWithDelay,
} from "../../src/modules/guide/components/helpers";

describe("guide helpers", () => {
  test("isValidHttpUrl correctly validates", () => {
    expect(isValidHttpUrl("https://example.com")).toBe(true);
    expect(isValidHttpUrl("http://foo.bar")).toBe(true);
    expect(isValidHttpUrl("ftp://invalid.com")).toBe(false);
    expect(isValidHttpUrl("not-a-url")).toBe(false);
  });

  test.each([
    "https://example.com",
    "/billing",
    "/",
    "./billing",
    "../billing",
    "?tab=plans",
    "#plans",
  ])("isNavigableUrl accepts %s", (url) => {
    expect(isNavigableUrl(url)).toBe(true);
  });

  test.each([
    "",
    "billing",
    "javascript:alert(1)",
    "data:text/html,hi",
    "ftp://invalid.com",
  ])("isNavigableUrl rejects %j", (url) => {
    expect(isNavigableUrl(url)).toBe(false);
  });

  test.each([
    ["/billing", true],
    ["javascript:alert(1)", false],
    ["", false],
  ])("maybeNavigateToUrlWithDelay with %j navigates: %s", (url, navigates) => {
    vi.useFakeTimers();
    const assign = vi.fn();
    vi.stubGlobal("location", { ...window.location, assign });

    maybeNavigateToUrlWithDelay(url, 100);
    vi.advanceTimersByTime(100);

    expect(assign.mock.calls).toEqual(navigates ? [[url]] : []);

    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  test("maybeNavigateToUrlWithDelay schedules navigation for valid url", () => {
    vi.useFakeTimers();
    const assignSpy = vi.fn();
    const originalLocation = window.location;
    // Override
    (
      globalThis as unknown as {
        location: Location & { assign: (url: string) => void };
      }
    ).location = { ...originalLocation, assign: assignSpy };

    maybeNavigateToUrlWithDelay("https://example.com", 100);

    // nothing yet
    expect(assignSpy).not.toHaveBeenCalled();
    vi.advanceTimersByTime(100);
    expect(assignSpy).toHaveBeenCalledWith("https://example.com");

    (globalThis as unknown as { location: Location }).location =
      originalLocation;
    vi.useRealTimers();
  });
});
