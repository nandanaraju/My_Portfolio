import React from 'react';
import { experiences, extras } from '../data';
import { Eyebrow, Reveal } from './ui';

const Experience = () => (
  <section id="experience" className="px-6 py-24 md:px-12">
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <Eyebrow>Where I&apos;ve worked</Eyebrow>
        <h2 className="section-title mt-3">My experience</h2>
      </Reveal>

      <div className="mt-12 space-y-6">
        {experiences.map((e, i) => (
          <Reveal key={e.role + e.period} delay={i * 100}
            className={`grid gap-6 p-6 md:grid-cols-[12rem_1fr] md:p-10 ${e.current ? 'bg-ink text-white' : 'border border-ink/20'}`}>
            <div>
              <p className={`font-mono text-sm ${e.current ? 'text-brand' : 'text-ink/60'}`}>{e.period}</p>
              <p className={`mt-1 text-xs uppercase tracking-widest ${e.current ? 'text-white/60' : 'text-ink/50'}`}>{e.type}</p>
            </div>
            <div>
              <h3 className="display text-3xl md:text-4xl">{e.role}</h3>
              <p className="mt-2 text-sm font-semibold">{e.company} <span className="font-normal opacity-60">· {e.location}</span></p>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed opacity-80 marker:text-brand">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2">
                {e.tags.map((t) => (
                  <li key={t} className={`rounded-full border px-3 py-1 text-xs ${e.current ? 'border-white/30' : 'border-ink/30'}`}>{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <h3 className="display text-3xl md:text-4xl">Events &amp; hackathons</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {extras.map((x) => (
            <div key={x.title} className="border-t-4 border-brand bg-white/60 p-5">
              <h4 className="font-display text-lg font-extrabold uppercase leading-tight">{x.title}</h4>
              <p className="mt-1 font-mono text-xs text-ink/50">{x.venue}</p>
              <p className="mt-3 text-sm text-ink/70">{x.desc}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

export default Experience;
