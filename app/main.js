// DataNusa — penggerak situs: rute hash, navigasi, dan render bagian.
// Rute berbentuk #/nama-bagian; tautan yang sama juga dipakai di navigasi,
// jadi setiap bagian bisa dicapai lewat tautan seperti yang diminta.

import { NAV, VIEWS } from './views.js';

const navEl = document.getElementById('nav');
const viewEl = document.getElementById('view');

// Bangun tautan navigasi sekali dari daftar bagian di views.js.
navEl.innerHTML = NAV.map(([id, label]) => `<a href="#/${id}" data-nav="${id}">${label}</a>`).join('');

function currentSection() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return Object.prototype.hasOwnProperty.call(VIEWS, hash) ? hash : 'overview';
}

function render() {
  const section = currentSection();
  const view = VIEWS[section];
  viewEl.innerHTML = view.render();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === section);
  });
  if (view.wire) view.wire();
  document.title = `DataNusa — ${NAV.find(([id]) => id === section)[1]}`;
}

window.addEventListener('hashchange', render);
render();
