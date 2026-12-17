import test from "node:test";
import assert from "node:assert/strict";
import { summarize } from "../src/summary.ts";

test("empty shifts have zero recovery", () => {
  assert.deepEqual(summarize([]), { recoveredMinutes: 0, pending: [] });
});

test("only approved changes count, and pending paths remain distinct", () => {
  const a = { file: "a/item.ts", minutes: 30, status: "pending" };
  const b = { ...a, file: "b/item.ts" };
  assert.deepEqual(summarize([b, a, b, { ...a, status: "approved" },
    { ...b, status: "rejected" }, { ...b, status: "approved", minutes: 15 }]),
    { recoveredMinutes: 45, pending: ["a/item.ts", "b/item.ts"] });
});

test("invalid estimates fail before reporting", () => {
  for (const minutes of [-1, 1.2, NaN]) {
    assert.throws(() => summarize([{ file: "a.ts", status: "approved", minutes }]), RangeError);
  }
});
