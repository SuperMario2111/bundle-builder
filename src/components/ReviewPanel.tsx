import { useState } from 'react';
import { catalog } from '../data/catalog';
import { formatPrice, reviewLines, totals, type Line } from '../state/bundle';
import { useBundle } from '../state/BundleContext';
import { saveState } from '../state/storage';
import type { BundleState } from '../types';
import { Icon } from './Icon';
import { PriceTag } from './PriceTag';
import { QuantityStepper } from './QuantityStepper';

function ReviewLine({ line }: { line: Line }) {
  const { product, quantity } = line;
  const monthly = product.billing === 'monthly';
  const price = (
    <PriceTag
      price={product.price * quantity}
      compareAtPrice={
        product.compareAtPrice === undefined ? undefined : product.compareAtPrice * quantity
      }
      monthly={monthly}
    />
  );

  if (monthly) {
    const [first, ...rest] = product.name.split(' ');
    return (
      <li className="line line--plan">
        <img className="line__plan-icon" src={line.image} alt="" />
        <span className="line__name">
          <strong>
            {first} <em>{rest.join(' ')}</em>
          </strong>
        </span>
        {price}
      </li>
    );
  }

  const label = line.variantLabel ? `${product.name}, ${line.variantLabel}` : product.name;
  return (
    <li className="line">
      <img className="line__thumb" src={line.image} alt="" />
      <span className="line__name">
        {product.name}
        {line.variantLabel && <small>{line.variantLabel}</small>}
      </span>
      <QuantityStepper product={product} variantId={line.variantId} quantity={quantity} label={label} />
      {price}
    </li>
  );
}

export function ReviewPanel() {
  const { state } = useBundle();
  // Remember which state was saved, so the message clears after any change.
  const [saved, setSaved] = useState<{ state: BundleState; ok: boolean } | null>(null);
  const [checkoutState, setCheckoutState] = useState<BundleState | null>(null);
  const { total, compareAt, savings, monthly } = totals(state, catalog);
  const groups = catalog.reviewOrder
    .map((id) => ({
      step: catalog.steps.find((s) => s.id === id)!,
      lines: reviewLines(state, catalog, id),
    }))
    .filter((group) => group.lines.length > 0);

  return (
    <aside className="review" id="review" aria-labelledby="review-title">
      <p className="eyebrow">Review</p>
      <div className="review__content">
        <div className="review__items">
          <h2 id="review-title">Your security system</h2>
          <p className="review__intro">
            Review your personalized protection system designed to keep what matters most safe.
          </p>
          {groups.length === 0 && <p className="review__empty">Your system is empty.</p>}
          {groups.map(({ step, lines }) => (
            <section className="group" key={step.id}>
              <h3>{step.reviewLabel}</h3>
              <ul>
                {lines.map((line) => (
                  <ReviewLine key={line.key} line={line} />
                ))}
              </ul>
            </section>
          ))}
          <div className="line shipping">
            <span className="line__thumb">
              <Icon name="truck" />
            </span>
            <span className="line__name">{catalog.shipping.label}</span>
            <PriceTag price={catalog.shipping.price} compareAtPrice={catalog.shipping.compareAtPrice} />
          </div>
        </div>

        <div className="summary">
          <img className="summary__seal" src="images/guarantee.png" alt="100% Wyze satisfaction guarantee" />
          <div className="summary__returns">
            <strong>30-day hassle-free returns</strong>
            <p>If you’re not totally in love with the product, we will refund you 100%.</p>
          </div>
          <div className="summary__totals" aria-live="polite">
            <span className="financing">as low as {formatPrice(monthly)}/mo</span>
            <p>
              {savings > 0 && <s>{formatPrice(compareAt)}</s>}
              <strong>{formatPrice(total)}</strong>
            </p>
          </div>
          <div className="summary__actions">
            {savings > 0 && (
              <p className="savings">
                Congrats! You’re saving {formatPrice(savings)} on your security bundle!
              </p>
            )}
            <button
              type="button"
              className="checkout"
              disabled={total === 0 && groups.length === 0}
              onClick={() => setCheckoutState(state)}
            >
              Checkout
            </button>
            <button type="button" className="save" onClick={() => setSaved({ state, ok: saveState(state) })}>
              Save my system for later
            </button>
            <p className="status" role="status">
              {saved?.state === state &&
                (saved.ok ? 'Your system has been saved.' : 'Could not save. Check your browser storage settings.')}
              {checkoutState === state && ' This is a prototype, so checkout stops here.'}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
