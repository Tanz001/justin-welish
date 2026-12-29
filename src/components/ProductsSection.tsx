import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, type ProductItem } from '../data/content';

const GOALS: { id: ProductItem['id']; label: string }[] = [
  { id: 'linkedin-os', label: 'Grow on LinkedIn' },
  { id: 'content-os', label: 'Publish every week' },
  { id: 'free-guides', label: 'Start free' },
];

export const ProductsSection: React.FC<{ onSelectProduct: (p: ProductItem) => void }> = ({ onSelectProduct }) => {
  const [goal, setGoal] = useState<ProductItem['id']>('linkedin-os');

  return (
    <section id="products" className="band">
      <div className="wrap">
        <h2 className="h2 max-w-[12em]">Playbooks built to run by one person</h2>
        <div className="mb-8 mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="text-[1.1rem] font-semibold">I want to</span>
          <div className="pick" role="group" aria-label="What do you want to do?">
            {GOALS.map((g) => (
              <button type="button" key={g.id} aria-pressed={goal === g.id} onClick={() => setGoal(g.id)}>
                {g.label}
              </button>
            ))}
          </div>
        </div>
        <div className="systems">
          {PRODUCTS.map((p) => (
            <article key={p.id} className={`system ${p.featured ? '' : 'free'} ${goal === p.id ? 'best on-dark' : ''}`}>
              {p.featured ? (
                <>
                  <h3>{p.name}</h3>
                  <p>{p.tagline}</p>
                  <ul>{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                </>
              ) : (
                <div>
                  <h3>{p.name}</h3>
                  <p>{p.tagline}</p>
                </div>
              )}
              <div className={p.featured ? 'foot' : ''}>
                <button type="button" className="btn" onClick={() => onSelectProduct(p)}>
                  {p.ctaLabel} <ArrowRight aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
