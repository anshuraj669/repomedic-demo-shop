import { useState } from "react";
import { PRODUCTS } from "./lib/products";
import { ProductCard } from "./components/ProductCard";
import { CheckoutForm } from "./components/CheckoutForm";

export function App() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  return (
    <div className="page">
      <div className="header">
        <div className="logo">BrewBox</div>
        <a href="https://instagram.com" className="social" aria-label="BrewBox on Instagram">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
            <rect x="3" y="3" width="18" height="18" rx="5" />
          </svg>
        </a>
      </div>
      <div className="hero">
        <div className="hero-title">Freshly roasted, delivered weekly</div>
        <p className="muted">Small-batch single origins from farms we know by name.</p>
      </div>
      <div className="grid">
        {PRODUCTS.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            quantity={quantities[p.id] ?? 0}
            onQuantity={(q) => setQuantities((prev) => ({ ...prev, [p.id]: q }))}
          />
        ))}
      </div>
      <CheckoutForm quantities={quantities} />
      <div className="footer muted">© BrewBox Coffee Co.</div>
    </div>
  );
}
