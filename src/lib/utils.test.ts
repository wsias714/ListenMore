import { test } from "node:test";
import assert from "node:assert/strict";
import { daysSince } from "./utils.ts";

test("days since a review are calendar days: 0 all day today, across New Year and a clock change", (t) => {
  const at = (...a: [number, number, number, number]) => t.mock.timers.setTime(new Date(...a).getTime());
  t.mock.timers.enable({ apis: ["Date"] });
  at(2027, 0, 1, 8);
  assert.deepEqual([daysSince("2027-01-01"), daysSince("2026-12-31"), daysSince(null)], [0, 1, null]);
  at(2027, 0, 1, 23);
  assert.deepEqual([daysSince("2027-01-01"), daysSince("2026-12-31")], [0, 1]);
  at(2027, 2, 15, 7); // clocks changed on March 14
  assert.equal(daysSince("2027-03-13"), 2);
});
