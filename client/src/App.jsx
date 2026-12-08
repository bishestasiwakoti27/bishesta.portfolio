import { useState } from 'react';
import Projects from './Projects.jsx';
import CvModal from './CvModal.jsx';
import Contact from './Contact.jsx';
import { asset } from './asset.js';
import { chipIcons, cardIcons } from './icons.js';
import { profile, skills, experience, education } from './data.js';

const Img = ({ src, alt, className }) => (
  <img className={className} src={asset(src)} alt={alt} onError={e => { e.currentTarget.style.visibility = 'hidden'; }} />
);

const Defs = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"><defs>
    <symbol id="lotus" viewBox="0 0 200 110">
      <g transform="translate(100,104)" fill="#f4c9d3" fillOpacity=".55" stroke="#e7a9b8" strokeOpacity=".6">
        {[-78,-52,-26,0,26,52,78].map(a => <ellipse key={a} cx="0" cy="-46" rx="23" ry="48" transform={`rotate(${a})`} />)}
      </g>
    </symbol>
    <symbol id="swirl" viewBox="0 0 120 120">
      <path d="M62 60C62 44 84 44 86 62C88 88 44 92 38 58C32 20 96 12 104 62C112 110 28 116 16 56" fill="none" stroke="#f4c9d3" strokeWidth="8" strokeLinecap="round" />
    </symbol>
  </defs></svg>
);
const Lotus = ({ className }) => <svg className={className} viewBox="0 0 200 110" aria-hidden="true"><use href="#lotus" /></svg>;
const Swirl = ({ style }) => <svg className="swirl" style={style} viewBox="0 0 120 120" aria-hidden="true"><use href="#swirl" /></svg>;

export default function App() {
  const [cv, setCv] = useState(false);
  const links = [['about','About'],['skills','Skills'],['experience','Experience'],['education','Education'],['projects','Projects'],['contact','Contact']];
  return (
    <>
      <Defs />
      {cv && <CvModal onClose={() => setCv(false)} />}
      <header className="nav">
        <nav>{links.map(([id, t]) => <a key={id} href={'#' + id}>{t}</a>)}</nav>
      </header>
      <main>
        <section id="top" className="slide hero">
          <Lotus className="lotus" />
          <div className="wrap">
            <h1>PORTFOLIO</h1>
            <p className="sub">Dream it, believe it, achieve it</p>
          </div>
          <div className="row hero-actions">
              <button className="btn" type="button" onClick={() => setCv(true)}>View CV</button>
              <a className="btn ghost" href="#about">View more</a>
            </div>
          <p className="hero-note">Passionate about turning ideas into clean, thoughtful code.</p>
        </section>

        <section id="about" className="slide">
          <Swirl style={{ right: '-20px', top: '-20px' }} /><Swirl style={{ left: '-30px', bottom: '-20px', width: '180px' }} />
          <div className="wrap about">
            <div>
              <h2 className="hello">Hello!</h2>
              {profile.about.map((p, i) => <p key={i}>{p}</p>)}
              <p>Contacts: <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> | <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`} target="_blank" rel="noreferrer">Email</a> | <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></p>
            </div>
            <div className="oval"><Img src={profile.photo} alt={profile.name} /></div>
          </div>
        </section>

        <section id="skills" className="slide skills"><div className="wrap">
          <h2 className="title">My skills</h2>
          <p className="sk-intro">The tools I build with, the foundations behind them, and the people skills that tie it all together.</p>
          <div className="sk-wrap">{skills.map(g => (
            <div className="sk-group" key={g.group}>
              <h3 className="sk-label">{g.group}</h3>
              <div className="sk-row">{g.cards.map(c => (
                <article className={'sk-card' + (c.feature ? ' feature' : '')} key={c.title}>
                  {cardIcons[c.title] && <img className="sk-ico" src={asset(`/images/icons/${cardIcons[c.title]}.svg`)} alt="" />}
                  <h4>{c.title}</h4>
                  <p className="chips">{c.items.map(t => <span key={t}>{chipIcons[t] && <img src={asset(`/images/icons/${chipIcons[t]}.svg`)} alt="" />}{t}</span>)}</p>
                </article>
              ))}</div>
            </div>
          ))}</div>
        </div></section>

        <section id="experience" className="slide"><div className="wrap narrow">
          <h2 className="title">Experience</h2>
          {experience.map(x => (
            <article className="card" key={x.company}>
              <h3>{x.role} – {x.company}</h3><p className="meta">{x.period}</p><p>{x.text}</p>
              <ul>{x.points.map(p => <li key={p}>{p}</li>)}</ul>
              {x.tags && <p className="tags">{x.tags.map(t => <span key={t}>{t}</span>)}</p>}
            </article>
          ))}
        </div></section>

        <section id="education" className="slide sage"><div className="wrap">
          <h2 className="title">Education</h2>
          <div className="grid">{education.map(e => (
            <article className="card c" key={e.title}><h3>{e.title}</h3><p className="meta">{e.period}</p><p>{e.place}</p></article>
          ))}</div>
        </div></section>

        <section id="projects" className="slide"><div className="wrap">
          <h2 className="title">Projects</h2>
          <p className="sk-intro">Selected work across software development, web, data analytics and UI/UX design.</p>
          <Projects />
        </div></section>

        <section id="contact" className="slide sage"><div className="wrap narrow">
          <h2 className="title">Let’s connect</h2>
          <p className="contact-links">
            <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`} target="_blank" rel="noreferrer">{profile.email}</a>
            <a href={`tel:${profile.phone}`}>{profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </p>
          <Contact />
        </div></section>
      </main>
      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
