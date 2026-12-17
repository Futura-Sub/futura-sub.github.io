/* Futura Sub Dive Team — script del sito.
   I contenuti stanno nei file della cartella /data: qui non serve modificare nulla
   per aggiungere eventi, corsi, orari o fotografie. */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pagina = document.body.dataset.page || '';

/* ---------- Icone (SVG minimali) ---------- */
const P = {
  onda:'<path d="M2 8c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0M2 14c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0M2 20c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0"/>',
  corso:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  foto:'<rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8 6l2-3h4l2 3"/>',
  aereo:'<path d="M10.5 13.5L3 11l1.5-1.5 8 .5 4.5-4.5c1-1 2.5-1 3 0s0 2-1 3L14.5 13l.5 8L13.5 22.5 11 15l-3 3v2.5L6.5 22 5 19l-3-1.5L3.5 16H6z"/>',
  persone:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-4 3.3-6 6.5-6s6 2 6.5 6"/><circle cx="17" cy="9" r="2.8"/><path d="M16 14c3 0 5 1.8 5.5 5"/>',
  pin:'<path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/>',
  monte:'<path d="M2 20l7-12 4 6 3-4 6 10z"/>',
  fiocco:'<path d="M12 2v20M4 6.5l16 11M20 6.5l-16 11M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5"/>',
  orologio:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  tel:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"/>',
  wa:'<path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4.2-1.1z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9a5 5 0 01-2.8-2.8l.9-1-1-2z"/>',
  fb:'<path d="M14 8h3V4h-3a4 4 0 00-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/>',
  yt:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>',
  ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
  tessera:'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2.5"/><path d="M13 10h5M13 14h4"/>',
  bombola:'<rect x="8" y="6" width="8" height="16" rx="4"/><path d="M10 6V3h4v3M14 3h4"/>',
  doc:'<path d="M6 2h8l5 5v15H6z"/><path d="M14 2v5h5M9 13h7M9 17h7"/>',
  freccia:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  sx:'<path d="M15 5l-7 7 7 7"/>', dx:'<path d="M9 5l7 7-7 7"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  lucchetto:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',
  play:'<path d="M8 5l11 7-11 7z"/>',
  sub:'<circle cx="16" cy="6" r="2.5"/><path d="M3 15l6-3 5 2 6-4M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'
};
const ico = (n, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${P[n] || ''}</svg>`;
window.FS_ICO = ico;

/* ---------- Dati ---------- */
const cache = {};
const carica = async nome => {
  if (cache[nome]) return cache[nome];
  const r = await fetch(`data/${nome}.json`, {cache: 'no-cache'});
  if (!r.ok) throw new Error(nome);
  return (cache[nome] = await r.json());
};
const oggi = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const MESI = ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
const MESI3 = MESI.map(m => m.slice(0, 3).toUpperCase());
const dataLunga = e => {
  if (e.dataTesto) return e.dataTesto;
  const a = parse(e.inizio), b = parse(e.fine || e.inizio);
  if (+a === +b) return `${a.getDate()} ${MESI[a.getMonth()]} ${a.getFullYear()}`;
  if (a.getMonth() === b.getMonth()) {
    const giorni = []; for (let d = a.getDate(); d <= b.getDate(); d++) giorni.push(d);
    const g = giorni.length <= 3 ? giorni.slice(0, -1).join(', ') + ' e ' + giorni.at(-1) : `${a.getDate()}–${b.getDate()}`;
    return `${g} ${MESI[a.getMonth()]} ${a.getFullYear()}`;
  }
  return `${a.getDate()} ${MESI[a.getMonth()]} – ${b.getDate()} ${MESI[b.getMonth()]} ${b.getFullYear()}`;
};
const futuro = e => parse(e.fine || e.inizio) >= oggi();
let SITO = null;
const waLink = (testo, chi) => {
  const r = chi === 'gite' ? (SITO?.referenteGite?.whatsapp || '393486392299') : (SITO?.referente?.whatsapp || '393459769014');
  return `https://wa.me/${r}?text=${encodeURIComponent(testo)}`;
};

/* ---------- Header e footer comuni ---------- */
const NAV = [
  ['index.html','Home','home'],['chi-siamo.html','Chi siamo','chi'],['eventi.html','Eventi e novità','eventi'],
  ['corsi.html','Corsi','corsi'],['piscina.html','Piscina e Aquagym','piscina'],['gite.html','Gite e viaggi','gite'],
  ['foto-video.html','Foto e video','foto'],['servizi-soci.html','Servizi soci','servizi'],['contatti.html','Contatti','contatti']
];
const header = () => `
<a class="skip" href="#contenuto">Vai al contenuto</a>
<header class="top">
  <div class="top-in">
    <a class="brand" href="index.html" aria-label="Futura Sub Dive Team, torna alla home">
      <img src="assets/img/logo-futura-sub.png" alt="Logo Futura Dive Team Ivrea" width="58" height="58">
      <span><b>Futura Sub Dive Team</b><small>Associazione subacquea · Ivrea</small></span>
    </a>
    <div class="top-social" data-top-social></div><a class="btn btn-rosso" href="diventa-socio.html">Diventa socio</a>
    <button class="menu-btn" aria-expanded="false" aria-controls="nav" aria-label="Apri il menu">${ico('menu')}</button>
  </div>
  <nav class="nav" id="nav" aria-label="Navigazione principale">
    <ul>${NAV.map(([h, t, k]) => `<li><a href="${h}"${k === pagina ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}
      <li class="cta"><a href="diventa-socio.html">Diventa socio</a></li></ul>
  </nav>
</header>`;
const footer = s => `
<footer class="piede">
  <div class="wrap piede-grid">
    <div>
      <div class="logo-p"><img src="assets/img/logo-futura-sub.png" alt="" width="72" height="72"><b>Futura Sub<br>Dive Team</b></div>
      <p>${esc(s.nomeLegale)} · ${esc(s.citta)}<br>Affiliata ${esc(s.affiliazione)}</p>
      <div class="social">
        <a href="${esc(s.social.facebook)}" aria-label="Facebook" rel="noopener" target="_blank">${ico('fb')}</a>
        <a href="${esc(s.social.youtube)}" aria-label="YouTube" rel="noopener" target="_blank">${ico('yt')}</a>
        ${s.social.instagram ? `<a href="${esc(s.social.instagram)}" aria-label="Instagram" rel="noopener" target="_blank">${ico('ig')}</a>` : ''}
      </div>
    </div>
    <div><h4>Contatti</h4><ul>
      <li>${ico('mail','style="width:16px;vertical-align:-3px"')} <a href="mailto:${esc(s.email)}">${esc(s.email)}</a></li>
      <li>${ico('tel','style="width:16px;vertical-align:-3px"')} <a href="tel:+39${s.referente.telefono.replace(/\s/g,'')}">${esc(s.referente.telefono)}</a> (${esc(s.referente.nome)})</li>
      <li>${ico('wa','style="width:16px;vertical-align:-3px"')} <a href="${waLink('Ciao Marco, vorrei informazioni sul Futura Sub')}" target="_blank" rel="noopener">Scrivi su WhatsApp</a></li>
      ${s.referenteGite ? `<li>${ico('aereo','style="width:16px;vertical-align:-3px"')} Gite: <a href="${waLink('Ciao Susanna, vorrei informazioni sulle gite del Futura Sub', 'gite')}" target="_blank" rel="noopener">${esc(s.referenteGite.nome)} · ${esc(s.referenteGite.telefono)}</a></li>` : ''}
      <li>${ico('pin','style="width:16px;vertical-align:-3px"')} ${s.sede ? esc(s.sede) : 'Ivrea (TO) · Aquagym alla ' + esc(s.piscina)}</li>
    </ul></div>
    <div><h4>Collegamenti</h4><ul>
      <li><a href="eventi.html">Eventi e novità</a></li><li><a href="corsi.html">Corsi</a></li>
      <li><a href="piscina.html">Piscina e Aquagym</a></li><li><a href="gite.html">Gite e viaggi</a></li>
      <li><a href="foto-video.html">Foto e video</a></li></ul></div>
    <div><h4>Il circolo</h4><ul>
      <li><a href="chi-siamo.html">Chi siamo</a></li><li><a href="servizi-soci.html">Servizi soci</a></li>
      <li><a href="diventa-socio.html">Diventa socio</a></li><li><a href="contatti.html">Contatti</a></li></ul></div>
  </div>
  <div class="wrap legale">
    <span>© ${new Date().getFullYear()} ${esc(s.nomeLegale)}</span>
    <span><a href="privacy.html">Privacy policy</a> · <a href="cookie.html">Cookie policy</a></span>
  </div>
</footer>`;

const montaLayout = async () => {
  document.body.insertAdjacentHTML('afterbegin', header());
  try { SITO = await carica('site'); } catch { SITO = null; }
  if (SITO) document.body.insertAdjacentHTML('beforeend', footer(SITO)); const ts = $('[data-top-social]'); if (ts && SITO) ts.innerHTML = [['facebook', 'Facebook', 'fb'], ['instagram', 'Instagram', 'ig'], ['youtube', 'YouTube', 'yt']] .filter(([k]) => SITO.social?.[k]).map(([k, n, i]) => `<a class="soc-${k}" href="${esc(SITO.social[k])}" target="_blank" rel="noopener" aria-label="${n} del Futura Sub">${ico(i)}</a>`).join(''); const TAB = [['index.html','Home','home','onda'],['eventi.html','Eventi','eventi','cal'],['foto-video.html','Foto','foto','foto'],['piscina.html','Piscina','piscina','sub'],['servizi-soci.html','Soci','servizi','persone']]; document.body.insertAdjacentHTML('beforeend', `<nav class="tabbar" aria-label="Navigazione rapida">${TAB.map(([h, t, k, i]) => `<a href="${h}"${k === pagina || (k === 'eventi' && pagina === 'ghiacci') ? ' aria-current="page"' : ''}>${ico(i)}<span>${t}</span></a>`).join('')}</nav>`);
  const btn = $('.menu-btn'), nav = $('#nav');
  btn.addEventListener('click', () => {
    const o = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', o);
    btn.innerHTML = ico(o ? 'x' : 'menu');
    document.body.style.overflow = o ? 'hidden' : '';
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) btn.click(); });
};

/* ---------- Animazioni allo scorrimento ---------- */
const rivela = () => {
  const els = $$('.rivela:not(.vista)');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('vista')); return; }
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('vista'); io.unobserve(x.target); } }), {rootMargin: '0px 0px -8% 0px'});
  els.forEach(e => io.observe(e));
};

/* ---------- Lightbox ---------- */
let lbLista = [], lbI = 0;
const lb = document.createElement('div');
lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Galleria fotografica');
lb.innerHTML = `<button class="x" aria-label="Chiudi">${ico('x')}</button><button class="prev" aria-label="Foto precedente">${ico('sx')}</button><figure><img alt=""><figcaption></figcaption></figure><button class="next" aria-label="Foto successiva">${ico('dx')}</button>`;
const lbMostra = () => { const f = lbLista[lbI]; $('img', lb).src = f.file; $('img', lb).alt = f.titolo || ''; $('figcaption', lb).textContent = [f.titolo, f.luogo, f.anno].filter(Boolean).join(' · '); $$('.prev,.next', lb).forEach(b => b.hidden = lbLista.length < 2); };
const lbApri = (lista, i) => { lbLista = lista; lbI = i; lbMostra(); lb.classList.add('on'); document.body.style.overflow = 'hidden'; $('.x', lb).focus(); };
const lbChiudi = () => { lb.classList.remove('on'); document.body.style.overflow = ''; };
lb.addEventListener('click', e => {
  if (e.target.closest('.x') || e.target === lb) lbChiudi();
  else if (e.target.closest('.prev')) { lbI = (lbI - 1 + lbLista.length) % lbLista.length; lbMostra(); }
  else if (e.target.closest('.next')) { lbI = (lbI + 1) % lbLista.length; lbMostra(); }
});
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('on')) return;
  if (e.key === 'Escape') lbChiudi();
  if (e.key === 'ArrowLeft') $('.prev', lb).click();
  if (e.key === 'ArrowRight') $('.next', lb).click();
});
window.FS_lightbox = lbApri;

/* ---------- Schede evento ---------- */
const GITE = ['Gita', 'Viaggio'];
const chiPrenota = e => GITE.includes(e.categoria) ? ['Susanna', 'gite'] : ['Marco', ''];
const cardEvento = e => {
  const f = futuro(e), a = parse(e.inizio), [nomeRef, chi] = chiPrenota(e);
  const img = e.immagine ? `<img src="${esc(e.immagine)}" alt="" loading="lazy" decoding="async" onerror="this.outerHTML='<div class=vuota></div>'">${e.creditoFoto ? `<a class="credito" href="${esc(e.creditoLink || '#')}" target="_blank" rel="noopener">${esc(e.creditoFoto)}</a>` : ''}` : `<div class="vuota">${ico('sub')}</div>`;
  const badge = e.dataTesto && !/^(\d|Ponte)/.test(e.dataTesto) ? `<div class="data-badge mese"><b>${MESI3[a.getMonth()]}</b><span>${a.getFullYear()}</span></div>` : `<div class="data-badge"><b>${a.getDate()}</b><span>${MESI3[a.getMonth()]}</span></div>`;
  const tag = !f ? '<span class="tag passato">Archivio</span>' : e.daConfermare ? '<span class="tag conferma">Da confermare</span>' : `<span class="tag">${esc(e.categoria)}</span>`;
  const dett = e.pagina ? `<a class="btn btn-scuro" href="${esc(e.pagina)}">Dettagli</a>` : `<button class="btn btn-scuro" data-scheda="${esc(e.id)}">Dettagli</button>`;
  const pren = f && e.prenota ? `<a class="btn btn-wa" href="${waLink(`Ciao ${nomeRef}, vorrei informazioni su: ${e.titolo} (${dataLunga(e)})`, chi)}" target="_blank" rel="noopener">${ico('wa')} Prenota</a>` : '';
  return `<article class="card rivela" data-cat="${esc(e.categoria)}">
    <div class="foto">${img}${badge}</div>
    <div class="corpo">${tag}<h3>${esc(e.titolo)}</h3>
      <div class="meta">${ico('cal')}<span>${esc(dataLunga(e))}${e.orario ? ' · ' + esc(e.orario) : ''}</span></div>
      <div class="meta">${ico('pin')}<span>${esc(e.luogo)}</span></div>
      <p>${esc(e.sommario)}</p>
      <div class="azioni">${dett}${pren}</div></div></article>`;
};
const scheda = document.createElement('dialog');
scheda.className = 'scheda';
const apriScheda = e => {
  scheda.innerHTML = `<button class="chiudi" aria-label="Chiudi">${ico('x', 'width="22"')}</button>
    ${e.immagine ? `<img src="${esc(e.immagine)}" alt="">` : ''}
    <div class="corpo"><span class="tag${futuro(e) ? '' : ' passato'}">${futuro(e) ? esc(e.categoria) : 'Archivio'}</span>
    <h2>${esc(e.titolo)}</h2>
    <div class="meta">${ico('cal')}<span>${esc(dataLunga(e))}${e.orario ? ' · ' + esc(e.orario) : ''}</span></div>
    <div class="meta">${ico('pin')}<span>${esc(e.luogo)}</span></div>
    ${e.testo ? `<div class="testo-scheda">${e.testo}</div>` : `<p style="margin-top:12px">${esc(e.sommario)}</p>`}
    ${e.daConfermare ? '<p class="avviso">Appuntamento in programma: date e dettagli sono da confermare.</p>' : ''}
    <div class="azioni" style="display:flex;gap:10px;flex-wrap:wrap">
      ${futuro(e) && e.prenota ? `<a class="btn btn-wa" href="${waLink(`Ciao ${chiPrenota(e)[0]}, vorrei informazioni su: ${e.titolo}`, chiPrenota(e)[1])}" target="_blank" rel="noopener">${ico('wa')} Chiedi informazioni</a>` : ''}
      ${e.album ? `<a class="btn btn-scuro" href="${esc(e.album)}" target="_blank" rel="noopener">Album fotografico</a>` : ''}
    </div></div>`;
  if (!scheda.isConnected) document.body.append(scheda);
  scheda.showModal();
};
scheda.addEventListener('click', ev => { if (ev.target === scheda || ev.target.closest('.chiudi')) scheda.close(); });
const collegaSchede = (eventi, root = document) => root.addEventListener('click', ev => {
  const b = ev.target.closest('[data-scheda]'); if (!b) return;
  const e = eventi.find(x => x.id === b.dataset.scheda); if (e) apriScheda(e);
});

/* ---------- Countdown ---------- */
const countdown = (el, data) => {
  const t = () => {
    const ms = data - new Date(); if (ms <= 0) { el.hidden = true; return; }
    const g = Math.floor(ms / 864e5), o = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
    el.innerHTML = `<div><b>${g}</b><span>giorni</span></div><div><b>${o}</b><span>ore</span></div><div><b>${m}</b><span>minuti</span></div>`;
  };
  t(); setInterval(t, 30000);
};

/* ---------- Orari ---------- */
const GIORNI = ['Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato','Domenica'];
const renderOrari = async () => {
  const box = $('[data-orari]'), sett = $('[data-settimana]');
  if (!box && !sett) return;
  try {
    const o = await carica('orari');
    const ora = s => s.inizio + (s.fine ? '–' + s.fine : '');
    if (box) box.innerHTML = o.settimana.map(s => `<div class="riga-orario ${esc(s.tipo)} rivela"><i>${ico(s.tipo === 'aquagym' ? 'onda' : 'sub')}</i><div><b>${esc(s.giorno)} · ${esc(s.attivita)}</b><span>${esc(s.dettaglio)}</span></div><time>${esc(ora(s))}</time></div>`).join('');
    if (sett) sett.innerHTML = GIORNI.map(g => { const ss = o.settimana.filter(s => s.giorno === g); return `<div class="giorno${ss.length ? ' attivo' : ''}"><h4>${g.slice(0, 3)}</h4>${ss.map(s => `<div class="slot ${esc(s.tipo)}"><b>${esc(ora(s))}</b>${esc(s.attivita)}</div>`).join('')}</div>`; }).join('');
    $$('[data-luogo-piscina]').forEach(e => e.textContent = o.luogo);
    $$('[data-nota-orari]').forEach(e => e.textContent = o.nota);
  } catch { if (box) box.innerHTML = '<p class="avviso">Non è stato possibile caricare gli orari.</p>'; }
};

/* ---------- Copertina a scorrimento (foto in data/copertina.json) ---------- */
const copertina = async () => {
  const box = $('[data-copertina]'); if (!box) return;
  const lista = await carica('copertina').catch(() => []);
  if (lista.length < 2 || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const imgs = [box.querySelector('img')];
  const prendi = i => {
    if (imgs[i]) return imgs[i];
    const f = lista[i], im = new Image();
    im.className = 'slide'; im.alt = f.descrizione || ''; im.decoding = 'async';
    im.style.objectPosition = f.posizione || '50% 50%'; im.src = f.file;
    box.append(im); return (imgs[i] = im);
  };
  let i = 0;
  prendi(1);
  setInterval(() => {
    if (document.hidden) return;
    const n = (i + 1) % lista.length, prox = prendi(n);
    if (!prox.complete) return; // aspetta che la foto sia caricata
    imgs[i].classList.remove('on'); prox.classList.add('on'); i = n;
    prendi((n + 1) % lista.length);
  }, 4500);
};

/* ---------- Storie stile Instagram (contenuti in data/storie.json) ---------- */ const storie = async () => { const box = $('[data-storie]'); if (!box) return; const lista = await carica('storie').catch(() => []); let viste = []; try { viste = JSON.parse(localStorage.getItem('fs-storie') || '[]'); } catch {} box.innerHTML = lista.map((s, i) => `<button class="storia tocca${viste.includes(s.titolo) ? ' vista' : ''}" data-s="${i}"><i><img src="${esc(s.copertina)}" alt="" loading="lazy"></i>${esc(s.titolo)}</button>`).join(''); const sv = document.createElement('div'); sv.className = 'sv'; sv.setAttribute('role', 'dialog'); sv.setAttribute('aria-modal', 'true'); document.body.append(sv); let si = 0, ki = 0, timer = 0, t0 = 0, dur = 5000, pausa = false, resto = dur, y0 = null; const segna = () => { const t = lista[si].titolo; if (!viste.includes(t)) viste.push(t); try { localStorage.setItem('fs-storie', JSON.stringify(viste)); } catch {} box.querySelector(`[data-s="${si}"]`)?.classList.add('vista'); }; const chiudi = () => { clearTimeout(timer); sv.classList.remove('on'); document.body.style.overflow = ''; }; const mostra = () => { const s = lista[si], k = s.slide[ki]; sv.innerHTML = `<div class="sv-box"><img class="sv-img${k.intera ? ' intera' : ''}" src="${esc(k.foto)}" alt="${esc(k.testo || '')}"> <div class="barre">${s.slide.map((_, n) => `<span><i style="width:${n < ki ? 100 : 0}%"></i></span>`).join('')}</div> <div class="sv-testa"><img src="${esc(s.copertina)}" alt="">${esc(s.titolo)}<button class="sv-x" aria-label="Chiudi">${ico('x')}</button></div> <div class="zona sx"></div><div class="zona dx"></div> <div class="sv-giu">${k.testo ? `<p>${esc(k.testo)}</p>` : ''}${s.link ? `<a href="${esc(s.link)}">${esc(s.pulsante || 'Apri')}</a>` : ''}</div></div>`; segna(); avvia(dur); }; const barra = () => sv.querySelectorAll('.barre i')[ki]; const avvia = ms => { clearTimeout(timer); resto = ms; t0 = Date.now(); const b = barra(); if (!b) return; b.style.transition = 'none'; b.style.width = (100 - ms / dur * 100) + '%'; b.offsetWidth; b.style.transition = `width ${ms}ms linear`; b.style.width = '100%'; timer = setTimeout(avanti, ms); }; const avanti = () => { const s = lista[si]; if (ki < s.slide.length - 1) ki++; else if (si < lista.length - 1) { si++; ki = 0; } else return chiudi(); mostra(); }; const indietro = () => { if (ki > 0) ki--; else if (si > 0) { si--; ki = 0; } mostra(); }; const ferma = () => { if (pausa) return; pausa = true; clearTimeout(timer); resto -= Date.now() - t0; const b = barra(); if (b) { b.style.width = getComputedStyle(b).width; b.style.transition = 'none'; } }; const riprendi = () => { if (!pausa) return; pausa = false; avvia(Math.max(resto, 300)); }; box.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; si = +b.dataset.s; ki = 0; sv.classList.add('on'); document.body.style.overflow = 'hidden'; mostra(); }); sv.addEventListener('click', e => { if (e.target.closest('.sv-x')) return chiudi(); if (e.target.closest('.zona.sx')) indietro(); else if (e.target.closest('.zona.dx')) avanti(); }); sv.addEventListener('pointerdown', e => { if (e.target.closest('.zona')) { y0 = e.clientY; setTimeout(() => { if (y0 !== null) ferma(); }, 220); } }); sv.addEventListener('pointerup', e => { if (y0 !== null && e.clientY - y0 > 90) { y0 = null; return chiudi(); } y0 = null; if (pausa) { e.stopPropagation(); riprendi(); sv.dataset.noclick = '1'; } }); sv.addEventListener('click', e => { if (sv.dataset.noclick) { delete sv.dataset.noclick; e.stopImmediatePropagation(); } }, true); document.addEventListener('keydown', e => { if (!sv.classList.contains('on')) return; if (e.key === 'Escape') chiudi(); if (e.key === 'ArrowRight') avanti(); if (e.key === 'ArrowLeft') indietro(); }); }; /* ---------- Home ---------- */
const initHome = async () => {
  copertina();
  const ev = await carica('eventi').catch(() => []);
  const prossimi = ev.filter(futuro).sort((a, b) => parse(a.inizio) - parse(b.inizio));
  const top = ev.find(e => e.inEvidenza && futuro(e));
  if (top) countdown($('[data-countdown]'), parse(top.inizio));
  const g = $('[data-prossimi]');
  if (g) { g.innerHTML = prossimi.slice(0, 6).map(cardEvento).join(''); collegaSchede(ev, g); }
  const gm = $('[data-prossimi-mobile]'); if (gm) { gm.innerHTML = prossimi.slice(0, 6).map(cardEvento).join(''); collegaSchede(ev, gm); } const cm = $('[data-countdown-mini]'); if (cm && top) { const t = () => { const ms = parse(top.inizio) - new Date(); if (ms <= 0) { cm.hidden = true; return; } const g = Math.floor(ms / 864e5), o = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60; cm.innerHTML = `<span>${g}<small>giorni</small></span><span>${o}<small>ore</small></span><span>${m}<small>min</small></span>`; }; t(); setInterval(t, 30000); } storie(); const soc = $('[data-social]'); if (soc && SITO) { const S = [['facebook', 'Facebook', 'fb', '#1877f2'], ['instagram', 'Instagram', 'ig', '#d62976'], ['youtube', 'YouTube', 'yt', '#ff0000']]; soc.innerHTML = S.filter(([k]) => SITO.social?.[k]).map(([k, n, i, c]) => `<a class="social-card tocca" href="${esc(SITO.social[k])}" target="_blank" rel="noopener" style="--c:${c}"><span class="social-nome"><i>${ico(i)}</i><b>Seguici su ${n}</b></span></a>`).join(''); } const gal = await carica('galleria').catch(() => []); const fm = $('[data-foto-mobile]'); if (fm) { const l = gal.slice(0, 12); fm.innerHTML = l.map((x, i) => `<button class="tocca" data-i="${i}"><img src="${esc(x.file)}" alt="${esc(x.titolo)}" loading="lazy"><span>${esc(x.titolo)}</span></button>`).join(''); fm.onclick = e => { const b = e.target.closest('[data-i]'); if (b) lbApri(l, +b.dataset.i); }; }
  $$('.mosaico [data-foto]').forEach(b => b.addEventListener('click', () => {
    const lista = $$('.mosaico [data-foto]').map(x => ({file: x.dataset.foto, titolo: x.querySelector('span').firstChild.textContent.trim(), luogo: x.querySelector('small')?.textContent}));
    lbApri(lista, $$('.mosaico [data-foto]').indexOf(b));
  }));
  $('[data-poster]')?.addEventListener('click', () => lbApri([{file: 'assets/img/locandina-ghiacci-2027.jpg', titolo: 'Prova il brivido – Immersione sotto i ghiacci 2027'}], 0));
  rivela();
};

/* ---------- Area soci (domanda interattiva) ---------- */
const SERVIZI = [
  ['tessera','Rinnovo del tesseramento','Rinnova la tessera FIAS e l\'iscrizione al circolo.','rinnovo'],
  ['cal','Iscrizione agli eventi','Prenota il tuo posto negli appuntamenti del circolo.','eventi'],
  ['aereo','Iscrizione alle gite','Gite, viaggi e immersioni di gruppo.','gite'],
  ['bombola','Attrezzatura','Richiedi o prenota l\'attrezzatura del circolo.','attrezzatura'],
  ['corso','Informazioni sui corsi','Brevetti, specialità e allenamenti.','corsi'],
  ['doc','Modulistica e documenti','Moduli, regolamenti e documenti per i soci.','documenti']
];
const azioniServizio = {
  rinnovo: () => waLink('Ciao Marco, vorrei rinnovare il tesseramento al Futura Sub'),
  eventi: () => SITO?.moduli?.iscrizioneEventi || waLink('Ciao Marco, vorrei iscrivermi a un evento del Futura Sub:'),
  gite: () => waLink('Ciao Susanna, vorrei iscrivermi a una gita del Futura Sub:', 'gite'),
  attrezzatura: () => waLink('Ciao Marco, vorrei richiedere attrezzatura del circolo per'),
  corsi: () => 'corsi.html',
  documenti: () => SITO?.moduli?.areaRiservata || ''
};
const pannelloServizi = (chiari = false) => `<div class="servizi${chiari ? ' chiari' : ''}">${SERVIZI.map(([i, t, d, k]) => {
  const h = azioniServizio[k]();
  const ext = h.startsWith('http');
  return h ? `<a class="servizio" href="${esc(h)}"${ext ? ' target="_blank" rel="noopener"' : ''}><i>${ico(i)}</i><div><b>${t}</b><span>${d}</span></div></a>`
    : `<div class="servizio"><i>${ico(i)}</i><div><b>${t}</b><span>${d}</span><br><em>In arrivo</em></div></div>`;
}).join('')}</div>`;
const initDomandaSocio = () => {
  const box = $('[data-domanda-socio]'); if (!box) return;
  const out = $('[data-risposta]', box);
  box.addEventListener('click', e => {
    const b = e.target.closest('[data-socio]'); if (!b) return;
    $$('[data-socio]', box).forEach(x => x.setAttribute('aria-pressed', x === b));
    if (b.dataset.socio === 'si') {
      out.innerHTML = `<div class="pannello"><p>Ecco i servizi a tua disposizione. I servizi contrassegnati «In arrivo» si attiveranno con l'area riservata.</p>${pannelloServizi()}</div>`;
    } else {
      out.innerHTML = `<div class="pannello"><p style="font-size:20px">Benvenuto! Compila il modulo di adesione: ti ricontattiamo per conoscerci, provare l'acqua e scegliere il percorso giusto.</p><div class="azioni" style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-bianco" href="diventa-socio.html#modulo">Vai al modulo di adesione ${ico('freccia')}</a><a class="btn btn-linea" href="${waLink('Ciao Marco, vorrei conoscere il Futura Sub')}" target="_blank" rel="noopener">${ico('wa')} Scrivi a Marco</a></div></div>`;
    }
  });
};

/* ---------- Moduli con validazione ---------- */
const initModuli = () => $$('form[data-modulo]').forEach(form => {
  const tipo = form.dataset.modulo;
  const regole = {
    nome: v => v.trim().length >= 3 || 'Inserisci nome e cognome.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Inserisci un indirizzo email valido.',
    telefono: v => !v.trim() || /^[+\d][\d\s./-]{6,}$/.test(v.trim()) || 'Inserisci un numero di telefono valido.',
    telefonoObbl: v => /^[+\d][\d\s./-]{6,}$/.test(v.trim()) || 'Inserisci un numero di telefono valido.',
    messaggio: v => v.trim().length >= 5 || 'Scrivi un breve messaggio.',
    privacy: (v, el) => el.checked || 'Serve il consenso al trattamento dei dati.',
    attivita: () => $$('input[name=attivita]:checked', form).length > 0 || 'Scegli almeno un\'attività.'
  };
  const verifica = campo => {
    const el = form.elements[campo.dataset.campo] || $(`[name=${campo.dataset.campo}]`, form);
    const r = regole[campo.dataset.regola](el?.value ?? '', el);
    campo.classList.toggle('ko', r !== true);
    $('.err', campo).textContent = r === true ? '' : r;
    return r === true;
  };
  $$('[data-regola]', form).forEach(c => c.addEventListener('change', () => c.classList.contains('ko') && verifica(c)));
  form.addEventListener('submit', ev => {
    ev.preventDefault();
    const campi = $$('[data-regola]', form);
    const ok = campi.map(verifica).every(Boolean);
    if (!ok) { $('.ko input, .ko textarea, .ko select', form)?.focus(); return; }
    const d = new FormData(form);
    const att = d.getAll('attivita').join(', ');
    const righe = [
      ['Nome e cognome', d.get('nome')], ['Email', d.get('email')], ['Telefono', d.get('telefono')],
      ['Attività di interesse', att], ['Brevetto', d.get('brevetto')], ['Oggetto', d.get('oggetto')], ['Messaggio', d.get('messaggio')]
    ].filter(r => r[1]);
    const testo = righe.map(r => `${r[0]}: ${r[1]}`).join('\n');
    const oggetto = tipo === 'adesione' ? 'Richiesta di adesione al Futura Sub' : 'Richiesta informazioni dal sito';
    const endpoint = SITO?.moduli?.[tipo];
    const esito = $('.esito', form);
    if (endpoint) {
      /* Collegamento a un servizio esterno (Google Forms, Formspree, gestionale): invio reale */
      fetch(endpoint, {method: 'POST', body: d, headers: {Accept: 'application/json'}})
        .then(r => { if (!r.ok) throw 0; esito.innerHTML = '<h4>Richiesta inviata</h4><p>Grazie! Ti risponderemo al più presto.</p>'; form.reset(); })
        .catch(() => { esito.innerHTML = '<h4>Invio non riuscito</h4><p>Riprova più tardi o scrivi a futurasubivrea@gmail.com.</p>'; })
        .finally(() => esito.classList.add('on'));
      return;
    }
    const mail = `mailto:${SITO?.email || 'futurasubivrea@gmail.com'}?subject=${encodeURIComponent(oggetto)}&body=${encodeURIComponent(testo)}`;
    esito.innerHTML = `<h4>La tua richiesta è pronta</h4>
      <p>L'invio automatico non è ancora attivo, quindi i dati <strong>non sono stati inviati</strong>. Scegli come mandarli: si apre la tua app con il testo già compilato.</p>
      <div class="azioni"><a class="btn btn-rosso" href="${mail}">${ico('mail')} Invia via email</a>
      <a class="btn btn-wa" href="${waLink(oggetto + '\n\n' + testo)}" target="_blank" rel="noopener">${ico('wa')} Invia su WhatsApp</a>
      <button type="button" class="btn btn-scuro" data-copia>Copia il testo</button></div>
      <p class="nota-tec" style="margin-top:10px">Se l'app non si apre, scrivi a ${esc(SITO?.email || 'futurasubivrea@gmail.com')}.</p>`;
    esito.classList.add('on');
    $('[data-copia]', esito).addEventListener('click', async e => {
      try { await navigator.clipboard.writeText(testo); e.target.textContent = 'Testo copiato'; } catch { e.target.textContent = 'Copia non disponibile'; }
    });
    esito.scrollIntoView({behavior: 'smooth', block: 'nearest'});
  });
});

/* ---------- Pagina eventi: filtri + calendario + archivio ---------- */
const initEventi = async () => {
  const ev = (await carica('eventi').catch(() => [])).sort((a, b) => parse(a.inizio) - parse(b.inizio));
  const lista = $('[data-lista-eventi]'), filtri = $('[data-filtri]');
  let quando = 'futuri', cat = 'Tutte';
  const cats = ['Tutte', ...new Set(ev.map(e => e.categoria))];
  filtri.innerHTML = `<button data-q="futuri" aria-pressed="true">Prossimi</button><button data-q="passati" aria-pressed="false">Passati</button><button data-q="tutti" aria-pressed="false">Tutti</button><span style="width:12px"></span>` +
    cats.map(c => `<button data-c="${esc(c)}" aria-pressed="${c === cat}">${esc(c)}</button>`).join('');
  const disegna = () => {
    let l = ev.filter(e => quando === 'tutti' || (quando === 'futuri') === futuro(e));
    if (cat !== 'Tutte') l = l.filter(e => e.categoria === cat);
    if (quando === 'passati') l.reverse();
    lista.innerHTML = l.length ? l.map(cardEvento).join('') : '<p class="avviso">Nessun appuntamento con questi filtri.</p>';
    rivela();
  };
  filtri.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.q) { quando = b.dataset.q; $$('[data-q]', filtri).forEach(x => x.setAttribute('aria-pressed', x === b)); }
    if (b.dataset.c) { cat = b.dataset.c; $$('[data-c]', filtri).forEach(x => x.setAttribute('aria-pressed', x === b)); }
    disegna();
  });
  disegna(); collegaSchede(ev, lista);
  // archivio storico per anno
  const arch = $('[data-archivio]');
  if (arch) {
    const passati = ev.filter(e => !futuro(e)).reverse();
    arch.innerHTML = passati.map(e => `<a href="#${esc(e.id)}" data-scheda="${esc(e.id)}"><time>${esc(e.inizio.slice(0, 4))}</time><span>${esc(e.titolo)}</span></a>`).join('');
    collegaSchede(ev, arch);
  }
  // calendario
  const cal = $('[data-calendario]');
  let m = oggi(); m.setDate(1);
  const prossimo = ev.find(futuro); if (prossimo) { m = parse(prossimo.inizio); m.setDate(1); }
  const giorniEv = d => ev.filter(e => d >= parse(e.inizio) && d <= parse(e.fine || e.inizio) && !e.dataTesto?.match(/^[A-Z]/));
  const disegnaCal = () => {
    const y = m.getFullYear(), mm = m.getMonth(), primo = (new Date(y, mm, 1).getDay() + 6) % 7, nG = new Date(y, mm + 1, 0).getDate();
    let celle = ['L','M','M','G','V','S','D'].map(d => `<div class="dow">${d}</div>`).join('');
    for (let i = 0; i < primo; i++) celle += '<span></span>';
    for (let d = 1; d <= nG; d++) {
      const dt = new Date(y, mm, d), es = giorniEv(dt), o = +dt === +oggi();
      celle += es.length ? `<button class="d ev${futuro(es[0]) ? '' : ' pass'}${o ? ' oggi' : ''}" data-scheda="${esc(es[0].id)}" aria-label="${d} ${MESI[mm]}: ${esc(es[0].titolo)}" title="${esc(es[0].titolo)}">${d}</button>` : `<span class="d${o ? ' oggi' : ''}">${d}</span>`;
    }
    const mese = ev.filter(e => { const a = parse(e.inizio); return a.getFullYear() === y && a.getMonth() === mm; });
    cal.innerHTML = `<div class="cal-testa"><button data-m="-1" aria-label="Mese precedente">${ico('sx')}</button><h3>${MESI[mm]} ${y}</h3><button data-m="1" aria-label="Mese successivo">${ico('dx')}</button></div><div class="cal-grid">${celle}</div>
      <div style="margin-top:12px;font-size:14.5px">${mese.length ? mese.map(e => `<div class="meta">${ico('cal')}<a href="#${esc(e.id)}" data-scheda="${esc(e.id)}">${esc(e.titolo)}</a></div>`).join('') : '<span class="nota-tec">Nessun appuntamento in questo mese.</span>'}</div>`;
  };
  cal.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) { m.setMonth(m.getMonth() + +b.dataset.m); disegnaCal(); } });
  disegnaCal(); collegaSchede(ev, cal);
  const h = location.hash.slice(1); const dalHash = ev.find(e => e.id === h); if (dalHash) apriScheda(dalHash);
};

/* ---------- Gite ---------- */
const initGite = async () => {
  const ev = (await carica('eventi').catch(() => [])).sort((a, b) => parse(a.inizio) - parse(b.inizio));
  const gite = ev.filter(e => ['Gita', 'Viaggio'].includes(e.categoria));
  const p = $('[data-gite]');
  p.innerHTML = gite.filter(futuro).map(cardEvento).join('') || '<p class="avviso">Nuove gite in arrivo.</p>';
  collegaSchede(ev, p); rivela();
};

/* ---------- Corsi ---------- */
const initCorsi = async () => {
  const c = await carica('corsi').catch(() => []);
  $('[data-corsi]').innerHTML = c.map(x => `<article class="corso rivela" id="${esc(x.id)}">
    <div class="liv">${esc(x.tipo)}<b>${esc(x.livello)}</b></div>
    <div><h3>${esc(x.titolo)}</h3><p>${esc(x.descrizione)}</p>
      <div class="meta">${ico('orologio')}<span>Durata: ${esc(x.durata)} · Periodo: ${esc(x.periodo)}</span></div>
      <strong style="font-size:15px">Requisiti</strong><ul>${x.requisiti.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
      ${x.daCompletare ? '<p class="nota-tec" style="margin-top:10px">Programma e costi in aggiornamento: chiedi a Marco per i dettagli.</p>' : ''}</div>
    <div style="display:grid;gap:8px">${x.link ? `<a class="btn btn-scuro" href="${esc(x.link)}">Dettagli</a>` : ''}<a class="btn btn-rosso" href="${waLink(`Ciao Marco, vorrei iscrivermi / avere informazioni su: ${x.titolo}`)}" target="_blank" rel="noopener">Richiedi iscrizione</a></div>
  </article>`).join('');
  rivela();
};

/* ---------- Foto e video ---------- */
const initFoto = async () => {
  const g = await carica('galleria').catch(() => []);
  const box = $('[data-galleria]'), fl = $('[data-filtri-foto]');
  let alb = 'Tutte';
  const albums = ['Tutte', ...new Set(g.map(x => x.album))];
  fl.innerHTML = albums.map(a => `<button data-a="${esc(a)}" aria-pressed="${a === alb}">${esc(a)}</button>`).join('');
  const disegna = () => {
    const l = alb === 'Tutte' ? g : g.filter(x => x.album === alb);
    box.innerHTML = l.map((x, i) => `<button class="${i % 5 === 0 ? 'h2' : ''}" data-i="${i}"><img src="${esc(x.file)}" alt="${esc(x.titolo)}" loading="lazy" decoding="async"><span>${esc(x.titolo)}<small>${esc([x.album, x.luogo, x.anno].filter(Boolean).join(' · '))}</small></span></button>`).join('');
    box.onclick = e => { const b = e.target.closest('[data-i]'); if (b) lbApri(l, +b.dataset.i); };
  };
  fl.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; alb = b.dataset.a; $$('[data-a]', fl).forEach(x => x.setAttribute('aria-pressed', x === b)); disegna(); });
  disegna();
};

/* ---------- Servizi soci (pagina) ---------- */
const initServizi = () => { const b = $('[data-servizi]'); if (b) b.innerHTML = pannelloServizi(true); };

/* ---------- Evento ghiacci ---------- */
const initGhiacci = async () => {
  countdown($('[data-countdown]'), new Date(2027, 0, 29, 18, 0));
  $('[data-poster]')?.addEventListener('click', () => lbApri([{file: 'assets/img/locandina-ghiacci-2027.jpg', titolo: 'Locandina Prova il brivido 2027'}], 0)); const box = $('[data-album]'); if (box) { const g = (await carica('galleria').catch(() => [])).filter(x => x.album === box.dataset.album && !/locandina/.test(x.file)); box.innerHTML = g.map((x, i) => x.video ? `<div class="album-video"><video src="${esc(x.video)}" poster="${esc(x.file)}" autoplay muted loop playsinline preload="metadata"></video><span>${esc(x.titolo)}</span></div>` : `<button data-i="${i}"><img src="${esc(x.file)}" alt="${esc(x.titolo)}" loading="lazy" decoding="async"><span>${esc(x.titolo)}</span></button>`).join(''); box.onclick = e => { const b = e.target.closest('[data-i]'); if (b) lbApri(g, +b.dataset.i); }; }
};

/* ---------- Avvio ---------- */
(async () => {
  document.body.append(lb);
  await montaLayout(); const ph = $('.ph .wrap'); if (ph && pagina !== 'home') { const back = document.createElement('a'); back.className = 'indietro'; back.href = pagina === 'ghiacci' ? 'eventi.html' : 'index.html'; back.setAttribute('aria-label', 'Torna indietro'); back.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Indietro</span>'; back.addEventListener('click', e => { if (document.referrer.startsWith(location.origin) && history.length > 1) { e.preventDefault(); history.back(); } }); ph.prepend(back); }
  $$('[data-wa]').forEach(a => { a.href = waLink(a.dataset.wa, a.dataset.chi); a.target = '_blank'; a.rel = 'noopener'; });
  initDomandaSocio(); initModuli(); renderOrari();
  const init = {home: initHome, eventi: initEventi, gite: initGite, corsi: initCorsi, foto: initFoto, servizi: initServizi, ghiacci: initGhiacci}[pagina];
  try { if (init) await init(); } catch (e) { console.error(e); }
  rivela();
})();
}
