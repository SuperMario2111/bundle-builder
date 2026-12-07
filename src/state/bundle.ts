import type { BundleState, Catalog, Product } from '../types';

export const DEFAULT_MAX = 99;
export const STORAGE_KEY = 'bundle-builder:v1';

export const lineKey = (productId: string, variantId?: string) =>
  variantId ? `${productId}:${variantId}` : productId;

/** Every key that can hold a quantity for this product. */
export const productKeys = (product: Product) =>
  product.variants
    ? product.variants.map((v) => lineKey(product.id, v.id))
    : [product.id];

export function createInitialState(catalog: Catalog): BundleState {
  const activeVariants: Record<string, string> = {};
  for (const product of catalog.products) {
    // Chips are highlighted only on products that start with a quantity, as designed.
    if (product.variants && productKeys(product).some((k) => catalog.initialQuantities[k])) {
      activeVariants[product.id] = product.variants[0].id;
    }
  }
  return { quantities: { ...catalog.initialQuantities }, activeVariants };
}

export type Action =
  | { type: 'setQuantity'; product: Product; variantId?: string; quantity: number }
  | { type: 'selectVariant'; productId: string; variantId: string };

const clamp = (quantity: number, product: Product) =>
  Math.min(Math.max(Math.trunc(quantity), 0), product.maxQuantity ?? DEFAULT_MAX);

export function reducer(state: BundleState, action: Action): BundleState {
  switch (action.type) {
    case 'setQuantity': {
      if (action.product.locked) return state;
      const key = lineKey(action.product.id, action.variantId);
      return {
        ...state,
        quantities: { ...state.quantities, [key]: clamp(action.quantity, action.product) },
      };
    }
    case 'selectVariant':
      return {
        ...state,
        activeVariants: { ...state.activeVariants, [action.productId]: action.variantId },
      };
  }
}

export const productQuantity = (state: BundleState, product: Product) =>
  productKeys(product).reduce((sum, key) => sum + (state.quantities[key] ?? 0), 0);

/** Number of distinct products chosen in a step (not units or colors). */
export const selectedCount = (state: BundleState, catalog: Catalog, stepId: string) =>
  catalog.products.filter((p) => p.stepId === stepId && productQuantity(state, p) > 0).length;

export interface Line {
  key: string;
  product: Product;
  variantId?: string;
  variantLabel?: string;
  image: string;
  quantity: number;
}

export function reviewLines(state: BundleState, catalog: Catalog, stepId: string): Line[] {
  return catalog.products
    .filter((p) => p.stepId === stepId)
    .flatMap((product) => {
      const options = product.variants ?? [undefined];
      const chosen = options.filter(
        (v) => (state.quantities[lineKey(product.id, v?.id)] ?? 0) > 0,
      );
      return chosen.map((variant) => {
        // Name the color only when needed to tell lines apart.
        const showLabel =
          variant && (chosen.length > 1 || variant.id !== product.variants?.[0].id);
        const key = lineKey(product.id, variant?.id);
        return {
          key,
          product,
          variantId: variant?.id,
          variantLabel: showLabel ? variant.label : undefined,
          image: product.image,
          quantity: state.quantities[key],
        };
      });
    });
}

export function totals(state: BundleState, catalog: Catalog) {
  let total = 0;
  let compareAt = 0;
  for (const product of catalog.products) {
    const quantity = productQuantity(state, product);
    total += product.price * quantity;
    compareAt += (product.compareAtPrice ?? product.price) * quantity;
  }
  return {
    total,
    compareAt,
    savings: compareAt - total,
    monthly: Math.round(total * catalog.financing.monthlyRate),
  };
}

export const formatPrice = (cents: number) => `$${(cents / 100).toFixed(2)}`;
