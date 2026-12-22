import React, { useEffect, useRef } from 'react';

export const Reveal = ({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
};

export const Eyebrow = ({ children }) => (
  <p className="font-mono text-xs uppercase tracking-[0.25em] text-brand">{children}</p>
);

export const ArrowCircle = ({ className = '' }) => (
  <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink ${className}`} aria-hidden="true">
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  </span>
);

export const Logo = ({ className = '' }) => (
  <span className={`inline-flex items-center justify-center bg-ink font-display font-black italic text-white ${className}`} aria-hidden="true">
    
  </span>
);
