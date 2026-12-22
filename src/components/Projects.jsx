import React from 'react';
import { services } from '../data';
import { Eyebrow, Reveal, ArrowCircle } from './ui';

const Services = () => (
  <section id="services" className="px-6 py-24 md:px-12">
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <Eyebrow>What I offer</Eyebrow>
        <h2 className="section-title mt-3">Services</h2>
      </Reveal>
      <ul className="mt-12 border-t border-ink/15">
        {services.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 60}
            className="group flex flex-col gap-2 border-b border-ink/15 px-4 py-6 transition-colors duration-300 hover:bg-brand hover:text-white md:flex-row md:items-center md:gap-10">
            <span className="font-mono text-sm text-ink/40 group-hover:text-white/80 md:w-12">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="display flex-1 text-2xl md:text-4xl">{s.title}</h3>
            <p className="max-w-sm text-sm text-ink/70 group-hover:text-white/90">{s.description}</p>
            <ArrowCircle className="hidden bg-ink text-white opacity-0 transition group-hover:opacity-100 md:inline-flex" />
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default Services;
