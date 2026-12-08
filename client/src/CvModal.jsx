import { useEffect, useRef } from 'react';
import { asset } from './asset.js';

export default function CvModal({ onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div className="modal" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-panel" role="dialog" aria-modal="true" aria-label="Curriculum vitae">
        <button ref={closeRef} className="x" type="button" aria-label="Close CV" onClick={onClose}>×</button>
        <h3 className="d-title">Curriculum vitae</h3>
        {[1, 2].map(n => <img key={n} className="cv-page" src={asset(`/images/cv-${n}.jpg`)} alt={'CV page ' + n} />)}
        <div className="acts d-links"><a className="btn" href={asset('/Bishesta_Siwakoti_CV.pdf')} download="Bishesta_Siwakoti_CV.pdf">Download CV</a></div>
      </div>
    </div>
  );
}
