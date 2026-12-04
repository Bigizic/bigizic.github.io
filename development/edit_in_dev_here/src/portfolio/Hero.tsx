import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import type { PhaseState } from '../hooks/usePhase';
import { contact } from '../data/portfolio';

export const Hero: React.FC<{ phase: PhaseState }> = ({ phase }) => {
  const day = phase.phase === 'day';
  return (
    <header className="hero">
      <div>
        <div className="status mono">
          <span className="dot" /> Open to work <span className="sep">/</span> Full-stack engineer{' '}
          <span className="sep">/</span> Founder, Ngsell
        </div>
        <h1>
          A curious mind, wired like an <span className="hot">engineer.</span>
        </h1>
        <p className="lede">
          I'm Isaac Olalekan Ajibola, a software engineer who can't leave a "how does that work?" alone. I take
          problems apart, then build the API, the app or the Shopify store that solves them. Right now that's{' '}
          <b>Ngsell</b>, where merchants in Nigeria run their online store just by chatting.
        </p>
        <div className="links">
          <a className="chip" href={`mailto:${contact.email}`}>
            <Mail /> {contact.email}
          </a>
          <a className="chip" href={contact.github} target="_blank" rel="noopener noreferrer">
            <Github /> bigizic
          </a>
          <a className="chip" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin /> LinkedIn
          </a>
        </div>

        <div className="meter" aria-live="polite">
          <div className="meter-top mono">
            <span>{day ? '☀ Sun power' : '☾ Moon power'}</span>
            <span>{phase.power}%</span>
          </div>
          <div className="bar">
            <div className="fill" style={{ width: `${Math.max(phase.power, 4)}%` }} />
          </div>
          <small>{phase.note}</small>
        </div>
      </div>

      <div className="panel-wrap">
        <div className="sunburst" />
        <div className="panel">
          <img src="/art/sun-portrait.jpg" alt="Anime-style portrait of Isaac Ajibola in sunlight" />
          <img className="moon" src="/art/moon-portrait.jpg" alt="Anime-style portrait of Isaac Ajibola in moonlight" />
        </div>
        <div className="speech">
          {day ? 'Backend first.' : 'Still shipping.'}
          <br />
          {day ? 'Pride in the details.' : 'The moon keeps watch.'}
        </div>
        <div className="tag-note">Full power at {day ? '12:00' : '00:00'}</div>
      </div>
    </header>
  );
};
