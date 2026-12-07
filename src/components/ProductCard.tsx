import { lineKey, productQuantity } from '../state/bundle';
import { useBundle } from '../state/BundleContext';
import type { Product } from '../types';
import { PriceTag } from './PriceTag';
import { QuantityStepper } from './QuantityStepper';

export function ProductCard({ product }: { product: Product }) {
  const { state, dispatch } = useBundle();
  const picked = state.activeVariants[product.id];
  const variantId = picked ?? product.variants?.[0].id;
  const quantity = state.quantities[lineKey(product.id, variantId)] ?? 0;
  const selected = productQuantity(state, product) > 0;
  const shown = product.cardPrice ?? product;

  return (
    <article className={`card${selected ? ' card--selected' : ''}`}>
      <div className="card__media">
        {product.badge && <span className="badge">{product.badge}</span>}
        <img src={product.image} alt="" />
      </div>
      <div className="card__body">
        <h3>{product.name}</h3>
        {product.description && (
          <p>
            {product.description}{' '}
            {product.learnMoreUrl && (
              <a href={product.learnMoreUrl} target="_blank" rel="noreferrer">
                Learn More
              </a>
            )}
          </p>
        )}
        {product.variants && (
          <div className={`chips${picked || selected ? '' : ' chips--idle'}`} role="group" aria-label={`${product.name} color`}>
            {product.variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                className="chip"
                aria-pressed={variant.id === variantId}
                onClick={() =>
                  dispatch({ type: 'selectVariant', productId: product.id, variantId: variant.id })
                }
              >
                <img src={variant.image} alt="" />
                {variant.label}
              </button>
            ))}
          </div>
        )}
        <div className="card__footer">
          <QuantityStepper
            product={product}
            variantId={variantId}
            quantity={quantity}
            label={product.name}
          />
          <PriceTag
            price={shown.price}
            compareAtPrice={shown.compareAtPrice}
            monthly={product.billing === 'monthly'}
          />
        </div>
      </div>
    </article>
  );
}
