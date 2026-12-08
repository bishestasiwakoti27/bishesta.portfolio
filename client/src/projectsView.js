import { asset } from './asset.js';
// Builds the HTML for project cards and the details panel. Real screenshots only.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const chips = a => (a || []).map(t => '<span>' + esc(t) + '</span>').join('');

const PROFILE = 'https://github.com/bishestasiwakoti27';
function links(p) {
  const gh = '<a class="lnk" href="' + esc(p.github || PROFILE) + '" target="_blank" rel="noreferrer">GitHub</a>';
  const live = p.live ? '<a class="lnk" href="' + esc(p.live) + '" target="_blank" rel="noreferrer">Live demo</a>' : '';
  return gh + live;
}

export function cardHTML(p) {
  const more = p.tech.length > 4 ? '<span>+' + (p.tech.length - 4) + '</span>' : '';
  const cover = p.thumb && p.thumb.src ? '<img src="' + esc(asset(p.thumb.src)) + '" alt="' + esc(p.title) + ' cover" loading="lazy">' : '';
  return '<div class="thumb" data-open>' + cover + '</div><p class="cat">' + esc(p.category) +
    '</p><h3 data-open>' + esc(p.title) + '</h3><p class="sum">' + esc(p.summary) + '</p><p class="tags">' + chips(p.tech.slice(0, 4)) + more +
    '</p><div class="acts"><button class="btn" data-open type="button">View details</button>' + links(p) + '</div>';
}

const list = a => (a && a.length ? '<ul>' + a.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '');
const sec = (t, b) => (b ? '<section class="d-sec"><h4>' + t + '</h4>' + b + '</section>' : '');
const img = (s, alt) => '<img data-zoom src="' + esc(asset(s.src)) + '" alt="' + esc(s.caption || alt) + '" loading="lazy" tabindex="0">';
const shot = (s, alt, cls) => '<figure class="shot' + (cls ? ' ' + cls : '') + '"><div class="thumb">' + img(s, alt) + '</div>' + (s.caption ? '<figcaption>' + esc(s.caption) + '</figcaption>' : '') + '</figure>';
const grid = (a, alt, cls) => (a && a.length ? '<div class="shots' + (cls ? 's' : '') + '">' + a.map(s => shot(s, alt, cls)).join('') + '</div>' : '');
const inl = (s, alt) => (s ? '<figure class="inline">' + img(s, alt) + (s.caption ? '<figcaption>' + esc(s.caption) + '</figcaption>' : '') + '</figure>' : '');

export function detailHTML(p) {
  const imgs = (p.shots || []).filter(s => s.src), rest = imgs.slice(2);
  return '<p class="cat">' + esc(p.category) + '</p><h3 id="dlg-title" class="d-title">' + esc(p.title) + '</h3>' +
    (p.tagline ? '<p class="tagline">' + esc(p.tagline) + '</p>' : '') +
    sec('Overview', '<p>' + esc(p.description) + '</p>' + inl(imgs[0], p.title)) + sec('Objectives', list(p.objectives)) +
    sec('Implementation', p.implementation ? '<p>' + esc(p.implementation) + '</p>' + inl(imgs[1], p.title) : '') +
    sec('Key features', list(p.features)) + sec('Business logic', list(p.logic)) +
    sec('Technologies', '<p class="tags">' + chips(p.tech) + '</p>') + sec('What I learned', list(p.learned)) +
    sec('Screenshots', grid(rest, p.title + ' screenshot')) + sec('UML diagrams and documentation', grid(p.diagrams, p.title + ' diagram', 'diag')) +
    '<div class="acts d-links">' + links(p) + '</div>';
}
