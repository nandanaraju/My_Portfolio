import React from 'react';
import { education } from '../data';
import { Eyebrow, Reveal } from './ui';

const Education = () => (
  <section id="education" className="px-6 py-20 md:px-12">
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <Eyebrow>Academic background</Eyebrow>
        <h2 className="section-title mt-3">Education</h2>
      </Reveal>
      <ol className="mt-12 divide-y divide-ink/15 border-y border-ink/15">
        {education.map((e, i) => (
          <Reveal as="li" key={e.degree} delay={i * 80} className="grid gap-2 py-6 md:grid-cols-[10rem_1fr_1fr] md:items-baseline md:gap-8">
            <span className="font-mono text-sm text-brand">{e.period}</span>
            <h3 className="display text-2xl md:text-3xl">{e.degree}</h3>
            <p className="text-sm text-ink/70">{e.institution}<br /><span className="text-ink/50">{e.board}</span></p>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Education;
