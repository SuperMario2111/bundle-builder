import { formatPrice } from '../state/bundle';

interface Props {
  price: number;
  compareAtPrice?: number;
  monthly?: boolean;
}

export function PriceTag({ price, compareAtPrice, monthly }: Props) {
  const suffix = monthly ? '/mo' : '';
  return (
    <div className="price">
      {compareAtPrice !== undefined && compareAtPrice > price && (
        <s>
          {formatPrice(compareAtPrice)}
          {suffix}
        </s>
      )}
      <span>{price === 0 ? 'FREE' : formatPrice(price) + suffix}</span>
    </div>
  );
}
