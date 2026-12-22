import React, { useRef, useState } from 'react';
import { projects } from '../data';
import { Eyebrow, Reveal } from './ui';

const pad = (n) => String(n).padStart(2, '0');

const Work = () => {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);

  const scrollTo = (i) => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.max(0, Math.min(projects.length - 1, i));
    const card = track.children[next];
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    setIndex(next);
  };

  const onScroll = () => {
    const track = trackRef.current;
    const cardW = track.children[0].offsetWidth + 24;
    setIndex(Math.round(track.scrollLeft / cardW));
  };

  return (
    <section id="work" className="px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Selected projects</Eyebrow>
            <h2 className="section-title mt-3">Featured work</h2>
          </div>
          <p className="max-w-xs text-sm text-ink/70">
            Decentralized apps, enterprise blockchain networks, and full-stack products I&apos;ve designed and built.
          </p>
        </Reveal>

        <div className="mt-10 flex items-center justify-between">
          <span className="font-mono text-sm text-ink/60">{pad(index + 1)}-{pad(projects.length)}</span>
          <div className="flex gap-3">
            <button onClick={() => scrollTo(index - 1)} disabled={index === 0} aria-label="Previous project"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white transition hover:bg-brand disabled:opacity-30 disabled:hover:bg-ink">←</button>
            <button onClick={() => scrollTo(index + 1)} disabled={index === projects.length - 1} aria-label="Next project"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white transition hover:bg-brand disabled:opacity-30 disabled:hover:bg-ink">→</button>
          </div>
        </div>

        <div ref={trackRef} onScroll={onScroll}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4">
          {projects.map((p, i) => (
            <article key={p.title} className="group w-[85%] shrink-0 snap-start sm:w-[22rem]">
              <div className="relative aspect-[4/3] overflow-hidden bg-ink/10">
                <img src={p.image} alt={`${p.title} screenshot`} loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 bg-ink px-2 py-1 font-mono text-xs text-white">{pad(i + 1)}</span>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="display text-xl md:text-2xl">{p.title}</h3>
                <time className="shrink-0 font-mono text-xs text-ink/50">{p.date}</time>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.description}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-ink/30 px-3 py-1 text-xs font-medium">{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
