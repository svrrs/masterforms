import { expect, test } from "vitest";

test("deliberately fails to prove CI blocks merges", () => {
  expect(1).toBe(2);
});
