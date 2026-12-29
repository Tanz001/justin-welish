import React from 'react';
import { ArrowRight } from 'lucide-react';

const STEPS = [
  { title: 'Share your offer', text: 'Your product, who it’s for, and the Saturdays you have in mind.' },
  { title: 'Agree copy and date', text: 'Text only, short and clear. Copy is due the Monday before.' },
  { title: 'Reach 200,000+ inboxes', text: 'It goes out Saturday at 8:15 a.m. ET, clearly labelled as sponsored.' },
];

export const SponsorSection: React.FC<{ onOpenSponsorModal: () => void }> = ({ onOpenSponsorModal }) => (
  <section id="sponsor" className="sponsor band on-dark">
    <div className="wrap">
      <div className="grid2">
        <div>
          <h2 className="h2">Put your business in front of people who read</h2>
          <p className="soft mt-6 max-w-[36em] text-[1.1rem]">
            Past sponsors include Calendly, Lovable, Kajabi, Semrush and FreshBooks.
          </p>
        </div>
        <div>
          <p className="mb-3 text-[1.1rem] font-semibold">One spot, from</p>
          <p className="price">$2,500</p>
          <button type="button" className="btn white mt-8" onClick={onOpenSponsorModal}>
            Ask about dates <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <ol>
        {STEPS.map((s) => (
          <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>
        ))}
      </ol>
    </div>
  </section>
);
