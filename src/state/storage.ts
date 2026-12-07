import type { BundleState, Catalog } from '../types';
import { DEFAULT_MAX, STORAGE_KEY, createInitialState, productKeys } from './bundle';

export function saveState(state: BundleState): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false; // storage blocked or full
  }
}

/** Returns the saved system, or the default one if nothing valid was saved. */
export function loadState(catalog: Catalog): BundleState {
  const initial = createInitialState(catalog);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initial;
    const saved = JSON.parse(raw) as Partial<BundleState>;
    if (!saved.quantities || !saved.activeVariants) return initial;

    const state: BundleState = { quantities: {}, activeVariants: initial.activeVariants };
    // Only accept products and variants that still exist in the catalog.
    for (const product of catalog.products) {
      for (const key of productKeys(product)) {
        const value = product.locked ? initial.quantities[key] : saved.quantities[key];
        if (typeof value === 'number' && Number.isInteger(value) && value > 0) {
          state.quantities[key] = Math.min(value, product.maxQuantity ?? DEFAULT_MAX);
        }
      }
      const active = saved.activeVariants[product.id];
      if (product.variants?.some((v) => v.id === active)) {
        state.activeVariants[product.id] = active;
      }
    }
    return state;
  } catch {
    return initial;
  }
}
