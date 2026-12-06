import assert from "node:assert/strict";
import test from "node:test";
import { getBackFallback, resolveAppBack } from "../src/lib/app-navigation";

test("back fallbacks take detail pages to their parent list", () => {
  assert.equal(getBackFallback("/evaluations/abc123"), "/evaluations");
  assert.equal(getBackFallback("/evaluations/abc123/history"), "/evaluations/abc123");
  assert.equal(getBackFallback("/admin/users/abc123"), "/admin/users");
  assert.equal(getBackFallback("/admin/reference-gemstones/new"), "/admin/reference-gemstones");
});

test("back fallback safely handles direct entry into top-level pages", () => {
  assert.equal(getBackFallback("/compare"), "/dashboard");
  assert.equal(getBackFallback("/about"), "/");
  assert.equal(getBackFallback("/"), "/");
});

test("app back uses and trims the in-app route stack", () => {
  assert.deepEqual(
    resolveAppBack(["/dashboard", "/evaluations", "/evaluations/abc123"], "/evaluations/abc123"),
    { destination: "/evaluations", remainingHistory: ["/dashboard", "/evaluations"] },
  );
});

test("app back rejects external routes and falls back when no route history exists", () => {
  assert.deepEqual(resolveAppBack(["https://example.com"], "/compare"), {
    destination: "/dashboard",
    remainingHistory: [],
  });
});
