import { test } from "node:test";
import assert from "node:assert/strict";
import type { Book } from "../src/types.ts";

const book = (id: string) => ({ id }) as Book;

test("two taps on Load starter library: only the first says books were loaded", async () => {
  const { claimStarterBooks } = await import("../src/lib/library.ts");
  // Both fetches resolve before the app renders again, so both see the same list.
  const latest = { current: [] as Book[] };
  const seed = [book("seed-a"), book("seed-b")];
  assert.equal(claimStarterBooks(latest, seed), 2);
  assert.equal(claimStarterBooks(latest, seed), 0);
});

test("a book that arrived while the starter library was loading is not counted", async () => {
  const { claimStarterBooks } = await import("../src/lib/library.ts");
  const latest = { current: [] as Book[] };
  latest.current = [book("seed-a")];
  assert.equal(claimStarterBooks(latest, [book("seed-a"), book("seed-b")]), 1);
});
