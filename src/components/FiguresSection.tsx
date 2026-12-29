import React from 'react';
import { AnimatedCounter } from './ui/AnimatedCounter';

export const FiguresSection: React.FC = () => (
  <section className="figs" aria-label="The business in numbers">
    <div><b><AnimatedCounter end={200000} suffix="+" /></b><span className="l">weekly readers</span></div>
    <div><b><AnimatedCounter end={51} suffix="%" /></b><span className="l">average open rate</span></div>
    <div><b><AnimatedCounter end={15} prefix="$" suffix="M+" /></b><span className="l">earned as a business of one</span></div>
    <div><b>0</b><span className="l">employees, ever</span></div>
  </section>
);
