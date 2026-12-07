export interface Variant {
  id: string;
  label: string;
  image: string;
}

export interface Price {
  /** All prices are in cents, to avoid floating point errors. */
  price: number;
  compareAtPrice?: number;
}

export interface Product extends Price {
  id: string;
  stepId: string;
  name: string;
  image: string;
  badge?: string;
  description?: string;
  learnMoreUrl?: string;
  variants?: Variant[];
  /** Used when the card shows a different price from the review panel. */
  cardPrice?: Price;
  billing?: 'monthly';
  maxQuantity?: number;
  /** Quantity cannot be changed by the shopper. */
  locked?: boolean;
}

export interface Step {
  id: string;
  title: string;
  icon: string;
  reviewLabel: string;
}

export interface Catalog {
  steps: Step[];
  reviewOrder: string[];
  shipping: Price & { label: string };
  financing: { monthlyRate: number };
  products: Product[];
  initialQuantities: Record<string, number>;
}

export interface BundleState {
  /** One entry per product, or per variant ("productId:variantId"). */
  quantities: Record<string, number>;
  /** productId -> selected variant id */
  activeVariants: Record<string, string>;
}
