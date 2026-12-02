import { useState } from "react";
import { validateCheckout } from "../lib/checkout";

export function CheckoutForm({ quantities }: { quantities: Record<string, number> }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const result = validateCheckout({ name, email, quantities });
    if (result.ok) {
      setErrors({});
      setDone(true);
    } else {
      setErrors(result.errors);
    }
  }

  if (done) return <p className="success">Thanks! Your beans are on the way.</p>;

  return (
    <form className="checkout" onSubmit={submit} noValidate>
      <div className="section-title">Checkout</div>
      <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
      {errors.name && <span className="error">{errors.name}</span>}
      <input placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
      {errors.email && <span className="error">{errors.email}</span>}
      <button type="submit" className="primary">Place order</button>
    </form>
  );
}
