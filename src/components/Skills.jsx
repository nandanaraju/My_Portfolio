import React from 'react';
import { skillGroups } from '../data';
import { Eyebrow, Reveal } from './ui';

const Skills = () => (
  <section id="skills" className="px-6 py-24 md:px-12">
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <Eyebrow>Tools of the trade</Eyebrow>
        <h2 className="section-title mt-3">Skills</h2>
      </Reveal>
      <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
        {skillGroups.map((g, i) => (
          <Reveal key={g.label} delay={(i % 2) * 100}>
            <h3 className="display border-b-2 border-ink pb-2 text-2xl">{g.label}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.skills.map((s) => (
                <li key={s} className="rounded-full border border-ink/30 px-4 py-1.5 text-sm font-medium transition hover:border-brand hover:bg-brand hover:text-white">{s}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
