import { expect, it } from "vitest";
import { formatCurrency } from "./format";

it("formats cents as dollars", () => {
  expect(formatCurrency(1850)).toBe("$18.50");
});
