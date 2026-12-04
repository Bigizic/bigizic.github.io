import { useCallback, useEffect, useState } from 'react';

// Day (06:00–18:00) belongs to the sun, night to the moon, in the visitor's local time.
// Sun power peaks at noon, moon power peaks at midnight.
export type Phase = 'day' | 'night';

export type PhaseState = {
  phase: Phase;
  power: number; // 0–100
  note: string;
  previewing: boolean;
  toggle: () => void;
};

const phaseFor = (h: number): Phase => (h >= 6 && h < 18 ? 'day' : 'night');

function read(override: Phase | null) {
  const d = new Date();
  const h = d.getHours() + d.getMinutes() / 60;
  const real = phaseFor(h);
  const phase = override ?? real;
  const previewing = override !== null && override !== real;

  // distance from the peak, in hours (0–6 inside its own half of the day)
  const fromPeak = phase === 'day' ? Math.abs(h - 12) : Math.min(h, 24 - h);
  const power = previewing ? 100 : Math.max(0, Math.round(100 - (fromPeak / 6) * 100));
  const t = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  let note: string;
  if (phase === 'day') {
    note = previewing
      ? 'Preview: daytime look.'
      : power >= 98
        ? 'It is noon. Full power.'
        : h < 12
          ? `${t} where you are. Sun power rising toward noon.`
          : `${t} where you are. The sun is setting. Night comes at 18:00.`;
  } else {
    note = previewing
      ? 'Preview: night look.'
      : power >= 98
        ? 'It is midnight. Full power.'
        : h >= 18
          ? `${t} where you are. The sun has set. Moon power rising toward midnight.`
          : `${t} where you are. The moon is fading. The sun is back at 06:00.`;
  }
  return { phase, power, note, previewing };
}

export function usePhase(): PhaseState {
  const [override, setOverride] = useState<Phase | null>(null);
  const [state, setState] = useState(() => read(null));

  useEffect(() => {
    const update = () => setState(read(override));
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, [override]);

  useEffect(() => {
    document.body.dataset.phase = state.phase;
  }, [state.phase]);

  // Turn on the day/night fade only after the first paint, so the page never fades in on load.
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));
    return () => cancelAnimationFrame(id);
  }, []);

  const toggle = useCallback(() => {
    setOverride(state.phase === 'day' ? 'night' : 'day');
  }, [state.phase]);

  return { ...state, toggle };
}
