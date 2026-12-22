import React from 'react';
import nanda from '../assets/images/nanda.png';
import { strengths, stats } from '../data';
import { Eyebrow, Reveal } from './ui';

const About = () => (
  <section id="about" className="px-6 py-24 md:px-12">
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <Eyebrow>Who I am</Eyebrow>
        <h2 className="section-title mt-3">About me</h2>
      </Reveal>

      <div className="mt-14 grid items-start gap-12 md:grid-cols-[1fr_1.3fr]">
        <Reveal className="relative mx-auto w-full max-w-sm md:mx-0">
          <div className="absolute -right-2 -top-2 h-full w-full bg-brand md:-right-4 md:-top-4" />
          <img src={nanda} alt="Nandana V" className="relative aspect-square w-full object-cover" />
        </Reveal>

        <Reveal delay={120} className="space-y-6 text-ink/80">
          <p className="font-display text-2xl font-bold leading-snug text-ink md:text-3xl">
            Blockchain architect and developer from Kollam, Kerala.
          </p>
          <p>
            I have a BSc in Mathematics and a Postgraduate Diploma in Blockchain from the Kerala Blockchain Academy.
          </p>
          <p>
            I design and build blockchain solutions for public and private networks. With <strong className="text-ink">Ethereum</strong> and <strong className="text-ink">Hyperledger Fabric</strong>, I build dApps, smart contracts, and blockchain infrastructure.
          </p>
          <ul className="flex flex-wrap gap-2 pt-2">
            {strengths.map((s) => (
              <li key={s} className="rounded-full border border-ink/30 px-4 py-1.5 text-sm font-medium">{s}</li>
            ))}
          </ul>
          <dl className="flex gap-10 border-t border-ink/15 pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xs uppercase tracking-widest text-ink/50">{s.label}</dt>
                <dd className="display text-5xl text-brand">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
