import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { PhaseState } from '../hooks/usePhase';
import { contact, cover } from '../data/portfolio';
import { buildPages, type Page } from './pages';

// The portfolio as a notebook. Swipe up/down (or scroll, or the arrow keys) to turn a page.
// Phone: one page at a time, a turned page swings off to the left.
// Desktop: the closed cover first, then two-page spreads.

const num = (i: number) => String(i).padStart(2, '0');
const TURN_MS = 880; // matches the .sheet transition
const STAGGER_MS = 90; // between pages when jumping several at once

type Layout = { spread: boolean; pw: number; ph: number; row: number; ml: number };

function measure(): Layout {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const spread = W >= 900 && H >= 560;
  const ph = spread ? Math.min(H - 56, 780) : H - 12;
  const pw = spread ? Math.min((W - 72) / 2, ph * 0.74) : Math.min(W - 12, 520);
  const row = Math.max(22, Math.min(34, Math.floor(ph / (spread ? 25 : 23))));
  const ml = spread ? 56 : Math.max(44, Math.round(pw * 0.13));
  return { spread, pw, ph, row, ml };
}

// how many sheets are turned when page p is showing
const flipsFor = (spread: boolean, p: number) => (spread ? (p === 0 ? 0 : Math.floor(p / 2) + 1) : p);
// which pages are showing with f sheets turned
const pagesShown = (spread: boolean, f: number, n: number) =>
  spread ? (f === 0 ? [0] : [2 * f - 2, 2 * f - 1].filter((i) => i >= 1 && i < n)) : [f];
// a computer page fits three freelance projects, a phone page two
const pagesFor = (spread: boolean) => buildPages(spread ? 3 : 2);

// The menu button on every page opens the contents sticky note:
// click or tap on a phone, hover with a mouse.
type Menu = {
  open: boolean;
  onClick: () => void;
  onEnter: (e: React.PointerEvent) => void;
  onLeave: (e: React.PointerEvent) => void;
};
type Controls = { menu: Menu; phase: PhaseState };

const Burger: React.FC<Menu> = ({ open, onClick, onEnter, onLeave }) => (
  <button
    className="burger"
    type="button"
    aria-label="Contents"
    aria-expanded={open}
    aria-controls="contents"
    onClick={onClick}
    onPointerEnter={onEnter}
    onPointerLeave={onLeave}
  >
    <i />
    <i />
    <i />
  </button>
);

const PhaseButton: React.FC<{ phase: PhaseState }> = ({ phase }) => (
  <button className="phase" type="button" aria-label="Switch day or night" onClick={phase.toggle}>
    {phase.phase === 'day' ? '☀ day' : '☾ night'}
  </button>
);

/** One page of ruled paper, or the cover. Leave out `i` for a blank page. */
const Paper: React.FC<Controls & { i?: number; page?: Page }> = ({ i, page, menu, phase }) => {
  if (i === undefined || !page) {
    return (
      <div className="pg">
        <span className="shade" />
      </div>
    );
  }
  if (page.cover) {
    return (
      <div className="pg cover">
        <div className="cover-in">
          <div className="cover-top">
            <Burger {...menu} />
            <PhaseButton phase={phase} />
          </div>
          {page.body}
        </div>
      </div>
    );
  }
  return (
    <div className="pg">
      <span className="shade" />
      <div className="band">
        <Burger {...menu} />
        <span className="title">{page.title}</span>
        <span className="grow" />
        <PhaseButton phase={phase} />
        <span className="no">
          No. <b>{num(i)}</b>
        </span>
      </div>
      <div className="pg-in">{page.body}</div>
    </div>
  );
};

/** The plain inside of a cover (desktop). */
const Inside: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div className="pg plain">
    <span className="shade" />
    <div className="inside">{children && <div className="note">{children}</div>}</div>
  </div>
);

export const Notebook: React.FC<{ phase: PhaseState }> = ({ phase }) => {
  const [layout, setLayout] = useState<Layout>(measure);
  const [flipped, setFlipped] = useState(0);
  const [moving, setMoving] = useState<Record<number, true>>({});
  const [instant, setInstant] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const closeTimer = useRef<number>();
  const target = useRef(0); // where the book is heading, ahead of the animation
  const stageRef = useRef<HTMLElement>(null);
  const { spread } = layout;
  const pages = useMemo(() => pagesFor(spread), [spread]);
  const N = pages.length;

  // ---------- the sheets ----------
  const openNote = () => {
    window.clearTimeout(closeTimer.current);
    setNoteOpen(true);
  };
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setNoteOpen(false), 280);
  };
  const mouseOnly = (fn: () => void) => (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') fn();
  };
  const menu: Menu = { open: noteOpen, onClick: openNote, onEnter: mouseOnly(openNote), onLeave: mouseOnly(closeSoon) };
  const controls: Controls = { menu, phase };
  const sheets: { front: React.ReactNode; back: React.ReactNode }[] = [];
  if (spread) {
    sheets.push({
      front: <Paper i={0} page={pages[0]} {...controls} />,
      back: (
        <Inside>
          <small>This portfolio belongs to</small>
          <span className="hand">{cover.name}</span>
          If found, please return to
          <br />
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </Inside>
      ),
    });
    for (let p = 1; p < N; p += 2) {
      sheets.push({
        front: <Paper i={p} page={pages[p]} {...controls} />,
        back: p + 1 < N ? <Paper i={p + 1} page={pages[p + 1]} {...controls} /> : <Inside />,
      });
    }
  } else {
    for (let p = 0; p < N; p++) sheets.push({ front: <Paper i={p} page={pages[p]} {...controls} />, back: <Paper {...controls} /> });
  }
  const S = sheets.length;
  const closedCover = flipped === 0 && Object.keys(moving).length === 0;
  const maxFlips = spread ? S : N - 1;

  // ---------- turning ----------
  const turnTo = useCallback(
    (want: number) => {
      const from = target.current;
      const to = Math.max(0, Math.min(maxFlips, want));
      if (to === from) return;
      target.current = to;
      const forward = to > from;
      const steps = Math.abs(to - from);
      for (let k = 0; k < steps; k++) {
        const j = forward ? from + k : from - 1 - k; // the sheet that turns on this step
        window.setTimeout(() => {
          setMoving((m) => ({ ...m, [j]: true }));
          setFlipped((f) => f + (forward ? 1 : -1));
          window.setTimeout(
            () =>
              setMoving((m) => {
                const rest = { ...m };
                delete rest[j];
                return rest;
              }),
            TURN_MS,
          );
        }, steps > 1 ? k * STAGGER_MS : 0);
      }
    },
    [maxFlips],
  );
  const next = useCallback(() => turnTo(target.current + 1), [turnTo]);
  const prev = useCallback(() => turnTo(target.current - 1), [turnTo]);

  // ---------- size; keep the same page when switching between phone and desktop ----------
  const now = useRef({ spread, title: '' });
  now.current = { spread, title: pages[pagesShown(spread, flipped, N)[0] ?? 0].title };
  useEffect(() => {
    const onResize = () => {
      const m = measure();
      if (m.spread !== now.current.spread) {
        // the page list changes with the screen, so find the same page by its title
        const p = Math.max(0, pagesFor(m.spread).findIndex((pg) => pg.title === now.current.title));
        const f = flipsFor(m.spread, p);
        target.current = f;
        setFlipped(f);
        setMoving({});
        setInstant(true);
      }
      setLayout(m);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  // a rebuilt book snaps into place, then turns smoothly again
  useLayoutEffect(() => {
    if (!instant) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setInstant(false)));
    return () => cancelAnimationFrame(id);
  }, [instant]);

  // ---------- input: swipe up = next page, down = back; scroll wheel and keys too ----------
  const api = useRef({ next, prev, noteOpen });
  api.current = { next, prev, noteOpen };
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let t0: { x: number; y: number } | null = null;
    let wheelLock = 0;
    const onStart = (e: TouchEvent) => {
      const t = e.touches[0];
      t0 = { x: t.clientX, y: t.clientY };
    };
    const onEnd = (e: TouchEvent) => {
      if (!t0) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - t0.x;
      const dy = t.clientY - t0.y;
      t0 = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 40) return; // a tap: let links work
      const forward = Math.abs(dy) >= Math.abs(dx) ? dy < 0 : dx < 0; // sideways swipes work too
      (forward ? api.current.next : api.current.prev)();
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(d) < 12 || Date.now() < wheelLock) return;
      wheelLock = Date.now() + 750;
      (d > 0 ? api.current.next : api.current.prev)();
    };
    const onKey = (e: KeyboardEvent) => {
      if (api.current.noteOpen && e.key === 'Escape') {
        setNoteOpen(false);
        return;
      }
      if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault();
        api.current.next();
      } else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        api.current.prev();
      }
    };
    stage.addEventListener('touchstart', onStart, { passive: true });
    stage.addEventListener('touchend', onEnd);
    stage.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    return () => {
      stage.removeEventListener('touchstart', onStart);
      stage.removeEventListener('touchend', onEnd);
      stage.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // click the outer edge of a page to turn it
  const onBookClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a,button')) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    if (x > r.width - 60) next();
    else if (x < 60 && spread) prev();
  };

  // a tap anywhere off the sticky note puts it away
  useEffect(() => {
    if (!noteOpen) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      if (!t.closest('.sticky, .burger')) setNoteOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [noteOpen]);

  // the page behind the stage goes green too, so nothing else shows past the edges on a phone
  useEffect(() => {
    document.body.classList.toggle('on-cover', flipped === 0);
  }, [flipped]);

  // the phone's browser bars take the notebook's colour: cover green, then the paper, day or night
  useEffect(() => {
    // wait a frame so the day/night colours are already in place
    const id = requestAnimationFrame(() => {
      const c = getComputedStyle(document.body)
        .getPropertyValue(flipped === 0 ? '--cover' : '--paper')
        .trim();
      let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'theme-color';
        document.head.appendChild(meta);
      }
      meta.content = c;
      document.documentElement.style.backgroundColor = c;
    });
    return () => cancelAnimationFrame(id);
  }, [flipped, phase.phase]);

  const goTo = (p: number) => {
    setNoteOpen(false);
    window.setTimeout(() => turnTo(flipsFor(spread, p)), 200);
  };

  const shown = pagesShown(spread, flipped, N);
  const vars = {
    '--pw': `${layout.pw}px`,
    '--ph': `${layout.ph}px`,
    '--row': `${layout.row}px`,
    '--ml': `${layout.ml}px`,
  } as React.CSSProperties;
  const still = instant ? { transition: 'none' } : undefined;

  return (
    <>
      <main
        ref={stageRef}
        className={`stage ${spread ? 'spread' : 'single'}${flipped === 0 ? ' on-cover' : ''}`}
        style={vars}
        aria-label="Isaac Ajibola's portfolio. Swipe up or down, scroll, or use the arrow keys to turn the pages."
      >
        <div className="frame">
        <div className={`book${spread && flipped === 0 ? ' closed' : ''}`} style={still} onClick={onBookClick}>
          <div className="book-shadow" />
          {/* the inside back cover: only drawn once the last sheet is turning or turned */}
          <div
            className="leaf right"
            style={{ visibility: spread && (flipped === S || moving[S - 1]) ? undefined : 'hidden' }}
          >
            {spread ? (
              <Inside>
                <small>The end</small>
                <span className="hand">Thanks for reading!</span>
                Turn back any time, or write to me at
                <br />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </Inside>
            ) : (
              <Paper {...controls} />
            )}
          </div>
          {sheets.map((s, j) => {
            const turned = j < flipped;
            // stacking order: a turning sheet on top, then the turned pile, then the unturned pile
            const rank = moving[j] ? 3 * S + j : turned ? j + 1 : 2 * S - j;
            // Only the pages you can see are drawn. iPhone Safari ignores z-index between flat
            // pages in 3D and draws them all on top of each other, so the rest are hidden.
            const showing = spread ? j === flipped || j === flipped - 1 : j === flipped;
            const nearTurn = moving[j] || moving[j - 1] || moving[j + 1];
            const hidden =
              !(showing || nearTurn) ||
              (!spread && turned && !moving[j]) || // on a phone a turned page is off to the left
              (closedCover && j > 0); // while the book rests shut, only the cover shows
            return (
              <div
                key={`${spread ? 's' : 'p'}${j}`}
                className={`sheet${turned ? ' flipped' : ''}`}
                style={{
                  zIndex: rank,
                  // a hair of depth per sheet, so Safari also knows which one is on top
                  transform: `translateZ(${(rank * 0.04).toFixed(2)}px) rotateY(${turned ? -180 : 0}deg)`,
                  visibility: hidden ? 'hidden' : undefined,
                  ...still,
                }}
              >
                <div className="face front">{s.front}</div>
                <div className="face back">{s.back}</div>
              </div>
            );
          })}
        </div>

        {/* the contents, on a yellow sticky note over the page with the menu button */}
        <nav
          id="contents"
          className={`sticky${noteOpen ? ' on' : ''}`}
          style={{ left: (spread && flipped === 0 ? layout.pw / 2 : 0) + 52 }} // just right of the menu button
          aria-label="Contents"
          aria-hidden={!noteOpen}
          onPointerEnter={mouseOnly(openNote)}
          onPointerLeave={mouseOnly(closeSoon)}
        >
          <strong className="sticky-title">Contents</strong>
          <ol>
            {pages.map((p, i) => (
              <li key={i}>
                <a
                  href={`#p${i}`}
                  className={shown.includes(i) ? 'here' : undefined}
                  tabIndex={noteOpen ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(i);
                  }}
                >
                  {p.title}
                  <b>{num(i)}</b>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        </div>
      </main>
    </>
  );
};
