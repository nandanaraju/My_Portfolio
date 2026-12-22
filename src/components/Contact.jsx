import React, { useState } from 'react';
import { profile } from '../data';
import { ArrowCircle, Eyebrow, Logo, Reveal } from './ui';

const links = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Email', href: `mailto:${profile.email}` },
];

const inputCls =
  'w-full border-b-2 border-ink/30 bg-transparent px-0 py-3 text-sm placeholder:text-ink/40 focus:border-brand focus:outline-none';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || `Message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="px-6 pt-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>Open to opportunities</Eyebrow>
          <h2 className="section-title mt-3">I&apos;m open to work &amp; collaboration</h2>
        </Reveal>

        <ul className="mt-12 text-center">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                className="group flex items-center justify-center gap-4 py-3 font-display text-3xl font-extrabold uppercase tracking-tight transition-colors hover:bg-brand hover:text-white md:text-5xl">
                {l.label}
                <ArrowCircle className="hidden bg-white opacity-0 transition group-hover:opacity-100 md:inline-flex" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-24 grid gap-14 md:grid-cols-2">
          <Reveal>
            <h2 className="display text-[clamp(3rem,8vw,6.5rem)]">Let&apos;s talk</h2>
            <a href={`mailto:${profile.email}`} className="mt-6 inline-block border-b-2 border-ink pb-1 font-display text-xl font-bold hover:border-brand hover:text-brand">
              {profile.email}
            </a>
          </Reveal>

          <Reveal as="form" delay={120} onSubmit={onSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <input className={inputCls} type="text" placeholder="Your name" aria-label="Your name" required value={form.name} onChange={set('name')} />
              <input className={inputCls} type="email" placeholder="Your email" aria-label="Your email" required value={form.email} onChange={set('email')} />
            </div>
            <input className={inputCls} type="text" placeholder="Subject" aria-label="Subject" value={form.subject} onChange={set('subject')} />
            <textarea className={`${inputCls} resize-none`} rows={4} placeholder="Your message" aria-label="Your message" required value={form.message} onChange={set('message')} />
            <button type="submit" className="pill-dark">Send message</button>
          </Reveal>
        </div>
      </div>

      <footer className="mx-auto mt-24 flex max-w-6xl items-center justify-between border-t border-ink/15 py-8 text-xs text-ink/60">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <Logo className="h-10 w-10 text-xl" />
      </footer>
    </section>
  );
};

export default Contact;
