import { describe, expect, it } from 'vitest';
import { catalog } from '../data/catalog';
import { createInitialState, reducer, reviewLines, selectedCount, totals } from './bundle';

const find = (id: string) => catalog.products.find((p) => p.id === id)!;

describe('bundle state', () => {
  const initial = createInitialState(catalog);

  it('matches the totals in the design', () => {
    expect(totals(initial, catalog)).toEqual({
      total: 18789,
      compareAt: 23881,
      savings: 5092,
      monthly: 1919,
    });
  });

  it('keeps a separate quantity for each variant', () => {
    const next = reducer(initial, {
      type: 'setQuantity',
      product: find('cam-v4'),
      variantId: 'black',
      quantity: 3,
    });
    expect(next.quantities['cam-v4:white']).toBe(1);
    expect(next.quantities['cam-v4:black']).toBe(3);
    const lines = reviewLines(next, catalog, 'cameras').filter((l) => l.product.id === 'cam-v4');
    expect(lines.map((l) => l.variantLabel)).toEqual(['White', 'Black']);
    expect(selectedCount(next, catalog, 'cameras')).toBe(2);
  });

  it('does not change locked products or go below zero', () => {
    const locked = reducer(initial, { type: 'setQuantity', product: find('sense-hub'), quantity: 5 });
    expect(locked).toBe(initial);
    const low = reducer(initial, { type: 'setQuantity', product: find('microsd'), quantity: -1 });
    expect(low.quantities.microsd).toBe(0);
  });
});
