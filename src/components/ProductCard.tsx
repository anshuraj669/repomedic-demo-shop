import clsx from "clsx";
import { useState } from "react";
import type { Product } from "../lib/products";
import { formatCurrency } from "../lib/format";
import { HeartIcon } from "./HeartIcon";

interface Props {
  product: Product;
  quantity: number;
  onQuantity: (q: number) => void;
}

export function ProductCard({ product, quantity, onQuantity }: Props) {
  const [liked, setLiked] = useState(false);
  return (
    <div className="card">
      <img src={product.image} width={320} height={220} alt={`Bag of ${product.name} coffee from ${product.origin}`} />
      <div className="card-body">
        <div className="card-title">{product.name}</div>
        <p className="muted">{product.origin}</p>
        <p className="muted">{product.notes}</p>
        <div className="row">
          <span className="price">{formatCurrency(product.priceCents)}</span>
          <select
            aria-label={`Quantity of ${product.name}`}
            value={quantity}
            onChange={(e) => onQuantity(Number(e.target.value))}
          >
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <button
            type="button"
            className={clsx("icon-btn", liked && "liked")}
            aria-label={`Favorite ${product.name}`}
            aria-pressed={liked}
            onClick={() => setLiked(!liked)}
          >
            <HeartIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
