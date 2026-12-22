import React, { useEffect, useState } from 'react';
import nanda from '../assets/images/nanda.png';
import { profile } from '../data';
import { Logo } from './ui';

const useTypewriter = (words) => {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    let t;
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), 1800);
    else if (deleting && text === '') {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    } else {
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? 40 : 80
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, wordIndex, words]);

  return text;
};

const Main = () => {
  const role = useTypewriter(profile.roles);

  return (
    <section id="main" className="relative min-h-screen overflow-hidden px-6 pb-16 pt-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="display text-[clamp(3.5rem,12vw,9.5rem)]">
          <span className="block">Nandana</span>
          <span className="flex items-center justify-end gap-4 md:gap-6 -mt-2">
            <span className="inline-flex h-[0.7em] w-[0.7em]"><Logo className="h-full w-full text-[0.5em]" /></span>
            <span>V</span>
          </span>
        </h1>

        <div className="relative mt-4 grid items-end gap-10 md:grid-cols-[1.1fr_1fr]">
          <div className="relative mx-auto w-full max-w-md md:mx-0">
            <div className="absolute inset-x-6 bottom-0 top-10 bg-brand" />
            <img
              src={nanda}
              alt="Portrait of Nandana V"
              className="relative z-10 aspect-[4/5] w-full object-cover object-top mix-blend-multiply grayscale contrast-125"
            />
            <div className="absolute inset-x-6 bottom-0 top-10 z-20 bg-brand mix-blend-screen opacity-40" aria-hidden="true" />
          </div>

          <div className="space-y-8 pb-6">
            <p className="max-w-sm text-sm leading-relaxed text-ink/70">
              I&apos;m a blockchain and full-stack developer who turns complex problems into simple, dependable software. I build decentralized apps, smart contracts, and fast web experiences.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#contact" className="pill-dark">Hire Me</a>
              <a href="#work" className="pill-outline">View Work</a>
            </div>
            <div className="max-w-xs border border-dashed border-ink/30 p-4 font-mono text-xs leading-6 text-ink/70" aria-label="Current role">
              <div>while (alive) {'{'}</div>
              <div className="pl-4">eat();</div>
              <div className="pl-4">sleep();</div>
              <div className="pl-4">code();</div>
              <div className="pl-4">repeat();</div>
              <div>{'}'}</div>
              <div className="mt-3 border-t border-ink/10 pt-3 text-ink">
                <span className="text-brand">role</span> = &quot;{role}&quot;<span className="animate-pulse text-brand">|</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Main;
