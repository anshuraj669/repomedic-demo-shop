import { z } from "zod";

export const CheckoutSchema = z.object({
  name: z.string({ required_error: "Name is required" }).min(2, "Name is too short"),
  email: z.string({ required_error: "Email is required" }).email("Enter a valid email"),
  quantities: z.record(z.number().int().min(0).max(20)),
});

export type Checkout = z.infer<typeof CheckoutSchema>;

export type CheckoutResult =
  | { ok: true; order: Checkout }
  | { ok: false; errors: Record<string, string> };

/** Validates the checkout form and returns one message per field. */
export function validateCheckout(input: unknown): CheckoutResult {
  const parsed = CheckoutSchema.safeParse(input);
  if (parsed.success) return { ok: true, order: parsed.data };
  const errors: Record<string, string> = {};
  for (const issue of parsed.error.errors) {
    const field = String(issue.path[0] ?? "form");
    errors[field] ??= issue.message;
  }
  return { ok: false, errors };
}

export const API_BASE = import.meta.env.VITE_API_BASE ?? "/api";
