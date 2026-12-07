import { useState } from 'react';
import { catalog } from '../data/catalog';
import { selectedCount } from '../state/bundle';
import { useBundle } from '../state/BundleContext';
import { Icon } from './Icon';
import { ProductCard } from './ProductCard';

export function Builder() {
  const { state } = useBundle();
  const [openId, setOpenId] = useState<string | null>(catalog.steps[0].id);

  const goNext = (index: number) => {
    const next = catalog.steps[index + 1];
    setOpenId(next?.id ?? null);
    const targetId = next ? `step-${next.id}` : 'review';
    // Wait for the layout to update before scrolling.
    requestAnimationFrame(() =>
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }),
    );
  };

  return (
    <div className="builder">
      {catalog.steps.map((step, index) => {
        const open = step.id === openId;
        const next = catalog.steps[index + 1];
        return (
          <section key={step.id} id={`step-${step.id}`} className={`step${open ? ' step--open' : ''}`}>
            <p className="eyebrow">
              Step {index + 1} of {catalog.steps.length}
            </p>
            <h2>
              <button
                type="button"
                className="step__header"
                aria-expanded={open}
                aria-controls={`panel-${step.id}`}
                onClick={() => setOpenId(open ? null : step.id)}
              >
                <Icon name={step.icon} />
                <span className="step__title">{step.title}</span>
                <span className="step__state">
                  <span className="step__count">{selectedCount(state, catalog, step.id)} selected</span>
                  <span className="chevron" aria-hidden="true" />
                </span>
              </button>
            </h2>
            <div id={`panel-${step.id}`} hidden={!open}>
              <div className="cards">
                {catalog.products
                  .filter((p) => p.stepId === step.id)
                  .map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
              </div>
              <button type="button" className="next" onClick={() => goNext(index)}>
                {next ? `Next: ${next.title}` : 'Next: Review your system'}
              </button>
            </div>
          </section>
        );
      })}
    </div>
  );
}
