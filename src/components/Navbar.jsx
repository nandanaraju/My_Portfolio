import React, { useEffect, useState } from 'react';
import { navLinks, profile } from '../data';
import { ArrowCircle } from './ui';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    navLinks.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        className={`fixed right-8 top-6 z-50 flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition md:right-24 ${
          open ? 'bg-brand rotate-90' : 'bg-ink hover:bg-brand'
        }`}
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        ) : (
          <span className="flex flex-col gap-1.5"><span className="block h-0.5 w-5 bg-white" /><span className="block h-0.5 w-5 bg-white" /></span>
        )}
      </button>

      {open && <div className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-[2px]" onClick={() => setOpen(false)} />}

      <nav
        aria-label="Main"
        className={`fixed right-8 top-20 z-50 w-[min(20rem,calc(100vw-4rem))] origin-top-right rounded-2xl bg-[#2a2a2a] p-3 text-white shadow-2xl transition duration-200 md:right-24 ${
          open ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'
        }`}
      >
        <ul>
          {navLinks.map((l) => {
            const isActive = active === l.href;
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className={`flex items-center justify-between rounded-lg px-4 py-3 font-display text-lg font-extrabold uppercase tracking-tight transition ${
                    isActive ? 'bg-brand' : 'hover:bg-white/10'
                  }`}
                >
                  {l.label}
                  {isActive && <ArrowCircle />}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mt-2 border-t border-white/10 px-4 pb-2 pt-4 text-sm">
          <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1} className="text-gray-300 hover:text-white">{profile.email}</a>
          <div className="mt-2 flex gap-4 text-xs text-gray-400">
            <a href={profile.github} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="hover:text-white">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="hover:text-white">LinkedIn</a>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
