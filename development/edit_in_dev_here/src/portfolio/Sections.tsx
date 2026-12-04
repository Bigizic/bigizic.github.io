import React from 'react';
import { Chapter } from './Layout';
import {
  certs,
  contact,
  projects,
  schools,
  shopify,
  sideProjects,
  skills,
  work,
  type Row,
} from '../data/portfolio';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

export const NowBuilding: React.FC = () => (
  <Chapter id="building" n={1} title="Now building" intro="The thing I'm putting most of my hours into right now.">
    <a className="feature" href="https://ngsell.com" {...ext}>
      <div className="feature-copy">
        <span className="badge">Live · Founder</span>
        <h3>Ngsell</h3>
        <div className="role">Founder &amp; engineer · 2026 – now</div>
        <p>
          An online store builder for Nigerian merchants, with an assistant that does the work. Add products, take
          payments in naira and track orders, just by chatting or sending a voice note. I build all of it: the API,
          the merchant web app, the iOS and Android app, admin and support.
        </p>
        <span className="go">Visit ngsell.com →</span>
      </div>
      <div className="feature-art" aria-hidden="true">
        <div className="phone">
          <div className="top">
            <span>Ngsell · Online</span>
            <span>9:41</span>
          </div>
          <div className="bubble me">How much have I made today?</div>
          <div className="bubble bot">
            <b>₦284,500</b>from 12 orders, your best day this week.
          </div>
          <div className="bubble me">Restock the leather slides, 10 more</div>
          <div className="bubble bot">Done. 12 in stock.</div>
        </div>
      </div>
    </a>
  </Chapter>
);

const Rows: React.FC<{ rows: Row[] }> = ({ rows }) => (
  <ol className="rows">
    {rows.map((row, i) => (
      <li className="row" key={row.title}>
        <span className="num">{String(i + 1).padStart(2, '0')}</span>
        <div>
          <h4>{row.title}</h4>
          <div className="meta">{row.meta}</div>
        </div>
        <ul>
          {row.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        {row.stamp.href ? (
          <a className="stamp live proj" href={row.stamp.href} {...ext}>
            {row.stamp.label}
          </a>
        ) : (
          <span className={`stamp ${row.stamp.tone}`}>{row.stamp.label}</span>
        )}
      </li>
    ))}
  </ol>
);

export const Work: React.FC = () => (
  <Chapter id="work" n={2} title="Work experience" intro="Teams I've shipped with.">
    <Rows rows={work} />
  </Chapter>
);

export const Shopify: React.FC = () => (
  <Chapter id="shopify" n={3} title="Shopify stores" intro="Stores I've built with Shopify teams.">
    <div className="panels">
      {shopify.map((store, i) => {
        const body = (
          <>
            <div>
              <span className="idx">{String(i + 1).padStart(2, '0')} · Shopify</span>
              <h4>{store.name}</h4>
              <p>{store.blurb}</p>
            </div>
            <div className="foot">
              <span className="mono">{store.url ? `${store.host} ↗` : store.host}</span>
              <span className={`stamp ${store.live ? 'live' : 'wip'}`}>{store.live ? 'Live' : 'In progress'}</span>
            </div>
          </>
        );
        return store.url ? (
          <a className="store" href={store.url} key={store.name} {...ext}>
            {body}
          </a>
        ) : (
          <div className="store wip" key={store.name}>
            {body}
          </div>
        );
      })}
    </div>
  </Chapter>
);

export const SideProjects: React.FC = () => (
  <Chapter
    id="side"
    n={4}
    title="Side projects"
    intro="Things I build to learn and play. All live on my own subdomains, so try them."
  >
    <div className="side-grid">
      {sideProjects.map((p) => (
        <a className={`side${p.all ? ' all' : ''}`} href={p.url} key={p.url} {...ext}>
          <span className="idx mono">{p.label}</span>
          <h4>{p.title}</h4>
          <p>{p.blurb}</p>
          <span className="mono go-s">{p.url.replace('https://', '')} ↗</span>
        </a>
      ))}
    </div>
  </Chapter>
);

export const Projects: React.FC = () => (
  <Chapter id="projects" n={5} title="Projects" intro="Full-stack builds for clients, from the API to the checkout.">
    <Rows rows={projects} />
  </Chapter>
);

export const Skills: React.FC = () => (
  <Chapter id="skills" n={6} title="Skills" intro="Backend APIs, product frontends, databases and cloud delivery.">
    <div className="skills">
      {skills.map((g) => (
        <div className="skill-card" key={g.title}>
          <h4>{g.title}</h4>
          <p>{g.blurb}</p>
          <div className="tags">
            {g.key.map((t) => (
              <span className="key" key={t}>
                {t}
              </span>
            ))}
            {g.rest.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Chapter>
);

export const Education: React.FC = () => (
  <Chapter
    id="education"
    n={7}
    title="Education"
    intro="Training in software engineering, backend systems and machine learning."
  >
    <div className="edu">
      {schools.map((s) => (
        <div className="scroll" key={s.org}>
          <div className="org">{s.org}</div>
          <h4>{s.title}</h4>
          <div className="when">{s.period}</div>
          <ul>
            {s.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      ))}
      <div className="certs">
        {certs.map((c) => (
          <a className="cert" href={c.url} key={c.title} {...ext}>
            <span>
              <b>{c.title}</b>
              <small>{c.meta}</small>
            </span>
            <span className="mono">View ↗</span>
          </a>
        ))}
      </div>
    </div>
  </Chapter>
);

export const Contact: React.FC = () => (
  <section className="contact" id="contact">
    <div className="kicker mono" style={{ justifyContent: 'center' }}>
      <span className="kanji">第八章</span> Final chapter
    </div>
    <h2>Let's build it.</h2>
    <p>Open to contract and full-time full-stack roles, Shopify builds and product collaborations.</p>
    <a className="mail" href={`mailto:${contact.email}`}>
      {contact.email}
    </a>
    <div className="socials">
      <a className="chip" href={contact.github} {...ext}>
        GitHub
      </a>
      <a className="chip" href={contact.linkedin} {...ext}>
        LinkedIn
      </a>
      <a className="chip" href={contact.x} {...ext}>
        X
      </a>
      <a className="chip" href={contact.directory} {...ext}>
        Side projects
      </a>
    </div>
  </section>
);
