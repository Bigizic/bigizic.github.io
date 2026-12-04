import React, { useEffect, useRef } from 'react';
import type { PhaseState } from '../hooks/usePhase';

const navItems = [
  { label: 'Building', href: '#building' },
  { label: 'Work', href: '#work' },
  { label: 'Shopify', href: '#shopify' },
  { label: 'Side projects', href: '#side' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
];

/** Back layer: grid on the sides, the sun or moon warrior centred and drifting slowly on scroll. */
export const Stage: React.FC = () => {
  const sun = useRef<HTMLDivElement>(null);
  const moon = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onScroll = () => {
      const y = window.scrollY;
      const t = `translateX(-50%) translateY(${-y * 0.08}px) scale(${1 + Math.min(y, 1200) / 12000})`;
      if (sun.current) sun.current.style.transform = t;
      if (moon.current) moon.current.style.transform = t;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="stage" aria-hidden="true">
      <div className="glow" />
      <div className="stage-grid" />
      <div className="figure sun" ref={sun} />
      <div className="figure moon" ref={moon} />
    </div>
  );
};

export const Nav: React.FC<{ phase: PhaseState }> = ({ phase }) => (
  <nav>
    <a className="brand" href="#top">
      <span className="seal">I</span>ISAAC AJIBOLA
    </a>
    <ul>
      {navItems.map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ))}
    </ul>
    <button className="phase-toggle" type="button" onClick={phase.toggle} aria-label="Preview day or night">
      {phase.phase === 'day' ? '☀ Day' : '☾ Night'}
    </button>
    <a className="cta" href="#contact">
      Let's talk
    </a>
  </nav>
);

export const Footer: React.FC<{ phase: PhaseState }> = ({ phase }) => (
  <footer className="mono">
    <span>© {new Date().getFullYear()} Isaac Ajibola</span>
    <span>{phase.phase === 'day' ? 'Built at full power ☀' : 'Built under the moon ☾'}</span>
  </footer>
);

const KANJI = ['第一章', '第二章', '第三章', '第四章', '第五章', '第六章', '第七章', '第八章'];

/** A numbered "chapter" section with the manga-style heading. */
export const Chapter: React.FC<{
  id: string;
  n: number;
  title: string;
  intro: string;
  children: React.ReactNode;
}> = ({ id, n, title, intro, children }) => (
  <section className="chapter" id={id}>
    <div className="chap-head">
      <div>
        <div className="kicker mono">
          <span className="kanji">{KANJI[n - 1]}</span> Chapter {String(n).padStart(2, '0')}
        </div>
        <h2>{title}</h2>
      </div>
      <p>{intro}</p>
    </div>
    {children}
  </section>
);
