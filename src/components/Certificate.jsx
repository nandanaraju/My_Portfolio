import React from 'react';
import { certificates } from '../data';
import { Eyebrow, Reveal } from './ui';

const Certificate = () => (
  <section id="certificates" className="px-6 py-24 md:px-12">
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <Eyebrow>Credentials</Eyebrow>
        <h2 className="section-title mt-3">Certificates</h2>
      </Reveal>
      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        {certificates.map((c, i) => (
          <Reveal as="article" key={c.id} delay={(i % 2) * 100} className="group">
            <div className="overflow-hidden border border-ink/15 bg-white">
              <img src={c.image} alt={`${c.title} certificate`} loading="lazy"
                className="aspect-[4/3] w-full object-contain transition duration-500 group-hover:scale-105" />
            </div>
            <h3 className="display mt-4 text-xl md:text-2xl">{c.title}</h3>
            <p className="mt-1 font-mono text-xs text-brand">{c.issuer}</p>
            <p className="mt-2 text-sm text-ink/70">{c.description}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Certificate;
