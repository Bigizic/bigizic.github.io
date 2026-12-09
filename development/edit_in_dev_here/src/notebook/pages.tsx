import React from 'react';
import {
  certificates,
  contact,
  cover,
  education,
  experience,
  freelanceProjects,
  hello,
  hobbies,
  ngsell,
  shopifyStores,
  sideProjects,
  skills,
  type Entry,
} from '../data/portfolio';

// Each page of the notebook, in order. Page 00 is the cover.
export type Page = { title: string; cover?: boolean; body: React.ReactNode };

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

const Title: React.FC<{ children: React.ReactNode; long?: boolean; cont?: boolean }> = ({ children, long, cont }) => (
  <h2 className={long ? 'long' : undefined}>
    <u>{children}</u>
    {cont && <small>cont.</small>}
  </h2>
);

const Item: React.FC<{ entry: Entry }> = ({ entry }) => (
  <div className="item">
    <h3>
      {entry.url ? (
        <a href={entry.url} {...ext}>
          {entry.title} ↗
        </a>
      ) : (
        entry.title
      )}
      {entry.stamp && <span className={entry.soon ? 'circle soon' : 'circle'}>{entry.stamp}</span>}
    </h3>
    {entry.meta && <p className="meta">{entry.meta}</p>}
    {entry.blurb && <p>{entry.blurb}</p>}
    {entry.points && (
      <ul>
        {entry.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    )}
  </div>
);

const Links: React.FC<{ email?: boolean; more?: boolean }> = ({ email, more }) => (
  <ul className="links">
    {email && (
      <li>
        <span>Email</span>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </li>
    )}
    <li>
      <span>GitHub</span>
      <a href={contact.github} {...ext}>
        {contact.githubHandle}
      </a>
    </li>
    <li>
      <span>LinkedIn</span>
      <a href={contact.linkedin} {...ext}>
        {contact.linkedinHandle}
      </a>
    </li>
    <li>
      <span>X</span>
      <a href={contact.x} {...ext}>
        {contact.xHandle}
      </a>
    </li>
    {more && (
      <li>
        <span>More</span>
        <a href={contact.directory} {...ext}>
          linktree.isaacajibola.com
        </a>
      </li>
    )}
  </ul>
);

// freelance projects, `perPage` to a page
const projectPages = (perPage: number): Page[] => {
  const out: Page[] = [];
  for (let i = 0; i < freelanceProjects.length; i += perPage) {
    const cont = i > 0;
    out.push({
    title: cont ? 'Freelance projects, cont.' : 'Freelance projects',
    body: (
      <>
        <Title long cont={cont}>
          Freelance projects
        </Title>
        {freelanceProjects.slice(i, i + perPage).map((e) => (
          <Item key={e.title} entry={e} />
        ))}
      </>
    ),
    });
  }
  return out;
};

/** All the pages. A computer page fits three freelance projects; a phone page fits two. */
export const buildPages = (projectsPerPage: number): Page[] => [
  {
    title: 'Cover',
    cover: true,
    body: (
      <>
        <div className="cover-word">Portfolio</div>
        <div className="cover-title">Isaac's</div>
        <div className="label">
          <div className="lno">
            No. <b>00</b>
          </div>
          <p className="f">
            <span className="k">Name</span>
            <span className="v">{cover.name}</span>
          </p>
          <p className="f">
            <span className="k">Occupation</span>
            <span className="v">{cover.occupation}</span>
          </p>
          <p className="f">
            <span className="k">Qualification</span>
            <span className="v">{cover.qualification}</span>
          </p>
        </div>
        <p className="cover-hint">
          <span className="phone">swipe up to open ↑</span>
          <span className="desk">scroll to open</span>
        </p>
      </>
    ),
  },
  {
    title: 'Hello',
    body: (
      <>
        <figure className="photo">
          <span className="tape l" />
          <span className="tape r" />
          <div className="pic">
            <img className="sun" src="/art/sun-portrait.jpg" alt="Anime-style portrait of Isaac Ajibola in sunlight" />
            <img className="moon" src="/art/moon-portrait.jpg" alt="Anime-style portrait of Isaac Ajibola in moonlight" />
          </div>
          <figcaption>yeah, that's me</figcaption>
        </figure>
        <h2 className="hello">
          <u>Hello there!</u>
        </h2>
        <p>{hello.intro}</p>
        <p className="gap" />
        <Links email />
      </>
    ),
  },
  {
    title: 'Now building',
    body: (
      <>
        <Title>Now building</Title>
        <h3>
          <a href={ngsell.url} {...ext}>
            Ngsell
          </a>
          <span className="circle">Live</span>
        </h3>
        <p className="meta">{ngsell.role}</p>
        <p>{ngsell.blurb}</p>
        <div className="shots">
          <figure className="photo shot sent">
            <span className="tape l" />
            <span className="tape r" />
            <div className="pic">
              <img
                src="/art/ngsell-chat-sent.jpg"
                alt="A voice note asking the Ngsell assistant to add sandals in sizes 38 to 45, black, brown and white, at two prices"
                loading="lazy"
              />
            </div>
          </figure>
          <figure className="photo shot reply">
            <span className="tape c" />
            <div className="pic">
              <img
                src="/art/ngsell-chat-reply.jpg"
                alt="The assistant's reply: a drafted Sandals product card with Discard, Apply and Apply and make public"
                loading="lazy"
              />
            </div>
          </figure>
        </div>
        <p>
          <a href={ngsell.url} {...ext}>
            Visit ngsell.com →
          </a>
        </p>
      </>
    ),
  },
  {
    title: 'Experience',
    body: (
      <>
        <Title>Experience</Title>
        {experience.map((e) => (
          <Item key={e.title} entry={e} />
        ))}
      </>
    ),
  },
  {
    title: 'Freelance Shopify stores',
    body: (
      <>
        <Title long>Freelance Shopify stores</Title>
        {shopifyStores.map((e) => (
          <Item key={e.title} entry={e} />
        ))}
      </>
    ),
  },
  {
    title: 'Side projects',
    body: (
      <>
        <Title>Side projects</Title>
        {sideProjects.map((e) => (
          <Item key={e.title} entry={e} />
        ))}
        <p className="gap" />
        <p className="hand">
          new ones coming soon… all of them live at{' '}
          <a href={contact.directory} {...ext}>
            linktree
          </a>
        </p>
      </>
    ),
  },
  ...projectPages(projectsPerPage),
  {
    title: 'Skills',
    body: (
      <>
        <Title>Skills</Title>
        {skills.map((g) => (
          <div className="item" key={g.title}>
            <h3>{g.title}</h3>
            <p>
              {g.key.map((k) => (
                <React.Fragment key={k}>
                  <span className="hl">{k}</span>,{' '}
                </React.Fragment>
              ))}
              {g.rest.join(', ')}
            </p>
          </div>
        ))}
      </>
    ),
  },
  {
    title: 'Education',
    body: (
      <>
        <Title>Education</Title>
        {education.map((e) => (
          <Item key={e.title} entry={e} />
        ))}
      </>
    ),
  },
  {
    title: 'Certificates',
    body: (
      <>
        <Title>Certificates</Title>
        {certificates.map((e) => (
          <Item key={e.title} entry={e} />
        ))}
      </>
    ),
  },
  {
    title: 'Off the clock',
    body: (
      <>
        <Title>Off the clock</Title>
        <ul className="stickers">
          {hobbies.map((h) => (
            <li className="sticker" key={h.file}>
              <span className="pic">
                <img className="sun" src={`/art/stickers/day/${h.file}.webp`} alt="" />
                <img className="moon" src={`/art/stickers/night/${h.file}.webp`} alt="" />
              </span>
              <span className="name">{h.label}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    title: "Let's talk",
    body: (
      <>
        <Title>Let's talk</Title>
        <div className="centred">
          <p>Got a project, a role or a question? Write to me.</p>
          <p className="gap" />
          <p className="big-mail">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <p className="gap" />
          <Links more />
          <p className="sign">— Isaac</p>
        </div>
      </>
    ),
  },
];
