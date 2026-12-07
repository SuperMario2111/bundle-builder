import { DEFAULT_MAX } from '../state/bundle';
import { useBundle } from '../state/BundleContext';
import type { Product } from '../types';

interface Props {
  product: Product;
  variantId?: string;
  quantity: number;
  label: string;
}

export function QuantityStepper({ product, variantId, quantity, label }: Props) {
  const { dispatch } = useBundle();
  const set = (next: number) =>
    dispatch({ type: 'setQuantity', product, variantId, quantity: next });

  return (
    <div className="stepper" role="group" aria-label={`Quantity of ${label}`}>
      <button
        type="button"
        onClick={() => set(quantity - 1)}
        disabled={product.locked || quantity <= 0}
        aria-label={`Decrease ${label}`}
      >
        −
      </button>
      <output>{quantity}</output>
      <button
        type="button"
        onClick={() => set(quantity + 1)}
        disabled={product.locked || quantity >= (product.maxQuantity ?? DEFAULT_MAX)}
        aria-label={`Increase ${label}`}
      >
        +
      </button>
    </div>
  );
}
