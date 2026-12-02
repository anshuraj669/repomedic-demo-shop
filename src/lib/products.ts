export interface Product {
  id: string;
  name: string;
  origin: string;
  notes: string;
  priceCents: number;
  image: string;
}

export const PRODUCTS: Product[] = [
  { id: "eth", name: "Yirgacheffe", origin: "Ethiopia", notes: "Jasmine, bergamot, honey", priceCents: 1850, image: "/ethiopia.svg" },
  { id: "col", name: "Huila Reserve", origin: "Colombia", notes: "Cocoa, red apple, caramel", priceCents: 1600, image: "/colombia.svg" },
  { id: "dec", name: "Night Owl Decaf", origin: "Peru", notes: "Brown sugar, almond", priceCents: 1450, image: "/decaf.svg" },
];
