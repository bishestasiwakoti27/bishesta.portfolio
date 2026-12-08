import { useEffect, useRef, useState } from 'react';
import projects from './projects.json';
import { cardHTML, detailHTML } from './projectsView.js';

const cats = ['All Projects', 'Software Development', 'Web Development', 'Data Analytics', 'UI/UX Design'];

export default function Projects() {
  const [cat, setCat] = useState(cats[0]);
  const [open, setOpen] = useState(null);
  const [zoom, setZoom] = useState(null);   // { src, alt } – full-size screenshot viewer
  const closeRef = useRef(null);
  const shown = cat === cats[0] ? projects : projects.filter(p => p.category === cat);


  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape') (zoom ? setZoom(null) : setOpen(null)); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, zoom]);

  const zoomIn = e => {
    const img = e.target.closest('[data-zoom]');
    if (img) setZoom({ src: img.getAttribute('src'), alt: img.getAttribute('alt') });
  };
  const zoomKey = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); zoomIn(e); } };

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {cats.map(c => (
          <button key={c} type="button" className={'chip' + (c === cat ? ' on' : '')} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="pgrid">
        {shown.map(p => (
          <article key={p.id} className="pcard" onClick={e => e.target.closest('[data-open]') && setOpen(p)} dangerouslySetInnerHTML={{ __html: cardHTML(p) }} />
        ))}
      </div>
      {open && (
        <div className="modal" onClick={e => e.target === e.currentTarget && setOpen(null)}>
          <div className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="dlg-title">
            <button ref={closeRef} className="x" type="button" aria-label="Close details" onClick={() => setOpen(null)}>×</button>
            <div onClick={zoomIn} onKeyDown={zoomKey} dangerouslySetInnerHTML={{ __html: detailHTML(open) }} />
          </div>
        </div>
      )}
      {zoom && (
        <div className="zoom" role="dialog" aria-modal="true" aria-label="Screenshot preview" onClick={() => setZoom(null)}>
          <button className="x" type="button" aria-label="Close preview" onClick={() => setZoom(null)}>×</button>
          <img src={zoom.src} alt={zoom.alt} />
          <p>{zoom.alt}</p>
        </div>
      )}
    </>
  );
}
