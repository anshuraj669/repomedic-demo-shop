import { describe, expect, it } from "vitest";
import { validateCheckout } from "./checkout";

describe("validateCheckout", () => {
  it("accepts a valid order", () => {
    const r = validateCheckout({ name: "Ada", email: "ada@example.com", quantities: { eth: 2 } });
    expect(r.ok).toBe(true);
  });

  it("reports missing fields with friendly messages", () => {
    const r = validateCheckout({ quantities: {} });
    expect(r).toEqual({ ok: false, errors: { name: "Name is required", email: "Email is required" } });
  });

  it("rejects a bad email", () => {
    const r = validateCheckout({ name: "Ada", email: "nope", quantities: {} });
    expect(r).toEqual({ ok: false, errors: { email: "Enter a valid email" } });
  });

  it("caps quantities", () => {
    const r = validateCheckout({ name: "Ada", email: "ada@example.com", quantities: { eth: 99 } });
    expect(r.ok).toBe(false);
  });
});
