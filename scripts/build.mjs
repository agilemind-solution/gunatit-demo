// Static site generator for the Gunatit Infrastructure concept demo.
// Usage: node scripts/build.mjs  ->  writes HTML into ./public
import { writeFileSync, mkdirSync } from 'node:fs';
import { site, projects, timeline, redevSteps } from '../src/data.mjs';

const OUT = new URL('../public/', import.meta.url);
const BUILD = Date.now().toString(36);
const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const wa = (text) => `https://wa.me/${site.whatsappRaw}?text=${encodeURIComponent(text)}`;

/* Brand glyphs (Instagram, Facebook, WhatsApp) and the Synquera mark slot */
const ICON_WA = `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.6.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.3Z"/></svg>`;
const ICON_PH = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1Z"/></svg>`;
const ICON_ML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11Zm2.2.5L12 12.2 18.8 7H5.2Z"/></svg>`;
// Riya: friendly illustrated assistant avatar for the demo chatbot
const RIYA = `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="32" fill="#f6d9c6"/><path d="M10 64c2-13 12-18 22-18s20 5 22 18Z" fill="#10162c"/><path d="M26 44h12v8c-3 3-9 3-12 0Z" fill="#e9b894"/><path d="M14 33c0-13 8-21 18-21s18 8 18 21c0 7-1 14-4 18-2-8-3-10-3-10H21s-1 2-3 10c-3-4-4-11-4-18Z" fill="#2a1a1a"/><ellipse cx="32" cy="33" rx="11.5" ry="13.5" fill="#f2c9a8"/><path d="M20 30c3-9 9-12 14-12 5 0 9 3 10 6-6 1-17 0-24 6Z" fill="#2a1a1a"/><circle cx="27.5" cy="34" r="1.5" fill="#2a1a1a"/><circle cx="36.5" cy="34" r="1.5" fill="#2a1a1a"/><path d="M28 40c2.5 2.3 5.5 2.3 8 0" fill="none" stroke="#b5483f" stroke-width="1.8" stroke-linecap="round"/><circle cx="24.5" cy="38" r="2.3" fill="#ef9a8e" opacity=".45"/><circle cx="39.5" cy="38" r="2.3" fill="#ef9a8e" opacity=".45"/></svg>`;
const ICON_IG = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"></path></svg>`;
const ICON_FB = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"></path></svg>`;
// Drop the real file at public/assets/img/synquera-logo.svg (light-on-dark horizontal logo). Until then only the wordmark text shows.
const SYN = `<img class="syn-logo" src="/assets/img/synquera-logo.svg" alt="" width="20" height="20" onload="this.parentNode.classList.add('has-logo')" onerror="this.remove()">`;
const demoBar = `<div class="demo-bar" role="note"><p>Concept demo by <a class="syn-credit" href="/pitch">${SYN}<b>Synquera Technologies</b></a> for Gunatit Group. <span>Not the official website. Project details are indicative.</span></p><button type="button" class="theme-toggle" data-theme-toggle aria-pressed="false">Colours: Original</button></div>`;

const chatData = {
  hi: 'Hi, I am Riya from Gunatit. This is a demo with a few sample questions. Tap one to try it.',
  q: [
    { q: 'Which projects are you building?', a: `Our two new launches, <a href="/projects/zenith">Zenith</a> (4 and 5 BHK duplex) and <a href="/projects/allure">Allure</a> (3 BHK), are rising in Naranpura with Pacifica Companies. Antilia Anant, Antilia One and Antilia are ready to move. <a href="/projects">See all projects</a>.` },
    { q: 'How does redevelopment work?', a: `If your society is 25 years or older and 75% of members agree, we can start the process. Our team handles approvals, design, construction and moving. <a href="/redevelopment">Check your eligibility</a>.` },
    { q: 'I want to visit a site', a: `We will arrange a visit and share the location on WhatsApp. <button type="button" class="chat-act" data-open="visit">Book a site visit</button>` },
    { q: 'How can I reach the team?', a: `Call <a href="tel:+${site.phoneRaw}">${site.phone}</a> or message us on <a href="${wa('Hi Gunatit, I would like to know more about your projects.')}" target="_blank" rel="noopener">WhatsApp</a>.` },
  ],
};

const chatbot = `
  <div class="chat" data-chat>
    <button class="chat-fab" type="button" aria-expanded="false" aria-controls="chat-panel" data-chat-toggle>
      <span class="chat-av">${RIYA}<i class="chat-dot"></i></span>
      <span class="chat-lbl"><b>Ask Riya</b><small>Online now</small></span>
    </button>
    <section class="chat-panel" id="chat-panel" role="dialog" aria-label="Riya, Gunatit assistant (demo)" hidden>
      <header><span class="chat-av sm">${RIYA}</span><div><b>Riya</b><small>Gunatit assistant, demo replies</small></div><button type="button" class="chat-x" aria-label="Close chat" data-chat-toggle>×</button></header>
      <div class="chat-log" role="log" aria-live="polite"><p class="msg bot">${chatData.hi}</p></div>
      <div class="chat-chips">${chatData.q.map((x, i) => `<button type="button" data-chat-q="${i}">${x.q}</button>`).join('')}</div>
      <script type="application/json" id="chat-data">${JSON.stringify(chatData.q).replace(/</g, '\\u003c')}</script>
    </section>
  </div>`;
const write = (path, html) => {
  const url = new URL(path, OUT);
  mkdirSync(new URL('.', url), { recursive: true });
  writeFileSync(url, html);
};

/* ------------------------------------------------------------------ */
/* Blueprint tower drawings (used in the hero and as image fallbacks)  */
/* ------------------------------------------------------------------ */
function rand(seed) {
  let s = seed % 2147483647 || 7;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

function tower({ x, base, w, floors, fh, wings, seed, crane = false, built = 1, dims = true, label = '', sub = '', href = '', i = 0 }) {
  const r = rand(seed);
  const h = floors * fh;
  const top = base - h;
  const parts = [];
  const d0 = 0.15 + i * 0.25; // stagger per tower
  // building mass that rises after the lines are drawn
  const builtFloors = Math.round(floors * built);
  const mTop = base - builtFloors * fh;
  parts.push(`<rect class="bp-mass" x="${x}" y="${mTop}" width="${w}" height="${builtFloors * fh}" style="--d:${(d0 + 1.2).toFixed(2)}s"/>`);
  // outline + floor slabs
  parts.push(`<rect class="bp-line" pathLength="1" x="${x}" y="${top}" width="${w}" height="${h}" style="--d:${d0.toFixed(2)}s"/>`);
  for (let f = 1; f < floors; f++) {
    const y = top + f * fh;
    parts.push(`<line class="bp-line thin" pathLength="1" x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" style="--d:${(d0 + 0.3 + f * 0.03).toFixed(2)}s"/>`);
  }
  // wings / cores
  const ww = w / wings;
  for (let k = 1; k < wings; k++) {
    parts.push(`<line class="bp-line thin" pathLength="1" x1="${x + k * ww}" y1="${top}" x2="${x + k * ww}" y2="${base}" style="--d:${(d0 + 0.5).toFixed(2)}s"/>`);
  }
  // windows
  for (let f = floors - builtFloors; f < floors; f++) {
    for (let k = 0; k < wings; k++) {
      const wx = x + k * ww;
      const gap = ww * 0.14;
      const winW = (ww - gap * 3) / 2;
      for (let n = 0; n < 2; n++) {
        const lit = r() > 0.74;
        parts.push(`<rect class="win${lit ? ' lit' : ''}" x="${(wx + gap + n * (winW + gap)).toFixed(1)}" y="${(top + f * fh + fh * 0.28).toFixed(1)}" width="${winW.toFixed(1)}" height="${(fh * 0.46).toFixed(1)}" style="--d:${(d0 + 1.9 + r() * 1.6).toFixed(2)}s"/>`);
      }
    }
  }
  // terrace / lift machine room
  parts.push(`<rect class="bp-line" pathLength="1" x="${x + w * 0.32}" y="${top - fh * 0.9}" width="${w * 0.36}" height="${fh * 0.9}" style="--d:${(d0 + 0.8).toFixed(2)}s"/>`);
  if (built >= 1) parts.push(`<rect class="bp-mass" x="${x + w * 0.32}" y="${top - fh * 0.9}" width="${w * 0.36}" height="${fh * 0.9}" style="--d:${(d0 + 1.4).toFixed(2)}s"/>`);
  // dimension line
  if (dims) {
    const dx = x - 14;
    parts.push(`<g class="bp-dim" style="--d:${(d0 + 1).toFixed(2)}s"><line x1="${dx}" y1="${top}" x2="${dx}" y2="${base}"/><line x1="${dx - 5}" y1="${top}" x2="${dx + 5}" y2="${top}"/><line x1="${dx - 5}" y1="${base}" x2="${dx + 5}" y2="${base}"/><text x="${dx - 8}" y="${(top + base) / 2}" transform="rotate(-90 ${dx - 8} ${(top + base) / 2})" text-anchor="middle">G + ${floors - 1}</text></g>`);
  }
  if (crane) {
    const cx = x + w * 0.78;
    const ct = top - fh * 4.2;
    parts.push(`<g class="bp-crane" style="--d:${(d0 + 0.6).toFixed(2)}s">
      <line pathLength="1" x1="${cx}" y1="${base}" x2="${cx}" y2="${ct}"/>
      <line pathLength="1" x1="${cx + 8}" y1="${base}" x2="${cx + 8}" y2="${ct}"/>
      <line pathLength="1" x1="${cx - w * 1.05}" y1="${ct}" x2="${cx + w * 0.42}" y2="${ct}"/>
      <line pathLength="1" x1="${cx + 4}" y1="${ct - fh * 1.2}" x2="${cx - w * 1.05}" y2="${ct}"/>
      <line pathLength="1" x1="${cx + 4}" y1="${ct - fh * 1.2}" x2="${cx + w * 0.42}" y2="${ct}"/>
      <g class="hook"><line x1="${cx - w * 0.6}" y1="${ct}" x2="${cx - w * 0.6}" y2="${ct + fh * 2.4}"/><rect x="${cx - w * 0.6 - 6}" y="${ct + fh * 2.4}" width="12" height="8"/></g>
    </g>`);
  }
  let labelSvg = '';
  if (label) {
    const lx = x + w / 2;
    const ly = (crane ? top - fh * 6.3 : top - fh * 2.2);
    labelSvg = `<g class="bp-label" style="--d:${(d0 + 2.2).toFixed(2)}s"><line x1="${lx}" y1="${ly + 8}" x2="${lx}" y2="${top - fh * 1.05}"/><text x="${lx}" y="${ly - 16}" text-anchor="middle" class="t1">${esc(label)}</text><text x="${lx}" y="${ly + 2}" text-anchor="middle" class="t2">${esc(sub)}</text></g>`;
  }
  const g = `<g class="bp-tower">${parts.join('')}${labelSvg}</g>`;
  return href ? `<a href="${href}" class="bp-link" aria-label="${esc(label)}, ${esc(sub)}">${g}</a>` : g;
}

function heroSkyline() {
  const base = 770;
  const fh = 26;
  const order = ['zenith', 'allure', 'antilia-anant', 'antilia-one', 'antilia'];
  const layout = [
    { x: 46, w: 176 },
    { x: 268, w: 140 },
    { x: 452, w: 178 },
    { x: 672, w: 160 },
    { x: 874, w: 138 },
  ];
  const towers = order.map((slug, i) => {
    const p = projects.find((q) => q.slug === slug);
    return tower({ ...layout[i], base, fh, floors: p.floors, wings: p.wings, seed: 11 + i * 7, crane: p.statusKey === 'launch', built: p.slug === 'zenith' ? 0.3 : p.statusKey === 'launch' ? 0.5 : 1, label: p.name, sub: p.locality, href: `/projects/${p.slug}`, i });
  });
  return `<svg class="skyline" viewBox="0 0 1040 800" role="img" aria-label="Blueprint drawing of Gunatit's five projects: Zenith, Allure, Antilia Anant, Antilia One and Antilia">
    <line class="bp-ground" pathLength="1" x1="0" y1="${base}" x2="1040" y2="${base}"/>
    ${towers.join('')}
    <g class="bp-dim" style="--d:2.6s"><text x="1035" y="794" text-anchor="end">Elevations drawn schematically, not to scale</text></g>
  </svg>`;
}

function fallbackArt(p, variant = 0) {
  const fh = 15;
  const w = 120 + p.wings * 20;
  const x = (400 - w) / 2;
  return `<svg class="fallback-art${variant ? ' built' : ''}" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <line class="bp-ground" x1="0" y1="282" x2="400" y2="282"/>${tower({ x, base: 282, w, floors: Math.min(p.floors, 15), fh, wings: p.wings, seed: 3 + p.hue * 13, crane: p.statusKey === 'launch' && !variant, built: variant || p.statusKey !== 'launch' ? 1 : 0.45, dims: true, i: 0 })}</svg>`;
}

const media = (p, src, { cls = '', alt = '', eager = false } = {}) => `
  <div class="media ${cls}">
    ${fallbackArt(p, 1)}
    <img src="${esc(src)}" alt="${esc(alt || p.name + ', ' + p.locality)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('is-fallback')">
  </div>`;

/* ------------------------------------------------------------------ */
/* Shared chrome                                                       */
/* ------------------------------------------------------------------ */
const [logoFirst, ...logoRest] = site.logoSources;
const logo = `<span class="logo"><img class="logo-img" src="${logoFirst}" data-f="${logoRest.join('|')}" alt="Gunatit Infrastructure" referrerpolicy="no-referrer" onload="this.parentNode.classList.add('has-img')" onerror="var f=(this.dataset.f||'').split('|').filter(Boolean);if(f.length){this.dataset.f=f.slice(1).join('|');this.src=f[0]}else{this.remove()}"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 34V14l12-8 12 8v20" /><path d="M14 34V20h12v14" /><path d="M20 20v14" /></svg><span class="logo-word"><b>Gunatit</b><small>Infrastructure</small></span></span>`;

const nav = (active) => {
  const links = [
    ['/projects', 'Projects', 'nav.projects'],
    ['/redevelopment', 'Redevelopment', 'nav.redev'],
    ['/about', 'About', 'nav.about'],
    ['/contact', 'Contact', 'nav.contact'],
  ];
  return `
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-head" data-head>
    <div class="wrap head-row">
      <a href="/" class="brand" aria-label="Gunatit Infrastructure home">${logo}</a>
      <nav class="main-nav" aria-label="Main">
        <ul>${links.map(([h, t, k]) => `<li><a href="${h}" data-i18n="${k}"${active === h ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul>
      </nav>
      <div class="head-actions">
        <a class="head-call" href="tel:+${site.phoneRaw}" aria-label="Call ${site.phone}">${ICON_PH}<span>${site.phone}</span></a>
        <button class="lang" type="button" data-lang-toggle aria-label="Switch language to Gujarati"><span class="on">EN</span><span class="gu">ગુ</span></button>
        <button class="btn btn-sun sm" type="button" data-open="visit" data-i18n="cta.visit">Book a site visit</button>
        <button class="burger" type="button" aria-expanded="false" aria-controls="drawer" data-burger><span></span><span></span><span class="sr">Menu</span></button>
      </div>
    </div>
    <div class="drawer" id="drawer" hidden>
      <ul>${links.map(([h, t, k]) => `<li><a href="${h}" data-i18n="${k}">${t}</a></li>`).join('')}</ul>
      <a class="drawer-call" href="tel:+${site.phoneRaw}">${site.phone}</a>
    </div>
  </header>`;
};

const projectOptions = (selected = '') =>
  projects.map((p) => `<option value="${esc(p.name)}"${p.slug === selected ? ' selected' : ''}>${esc(p.name)}, ${esc(p.locality)}</option>`).join('') + '<option value="Redevelopment">Redevelopment of our society</option><option value="Not sure yet">Not sure yet</option>';

const utmFields = `<input type="hidden" name="utm_source"><input type="hidden" name="utm_medium"><input type="hidden" name="utm_campaign"><input type="hidden" name="page">`;

const enquiryForm = ({ id, project = '', intent = 'visit', compact = false }) => `
  <form class="enquiry" id="${id}" data-enquiry data-intent="${intent}" novalidate>
    <div class="field"><label for="${id}-name">Your name</label><input id="${id}-name" name="name" autocomplete="name" required></div>
    <div class="field"><label for="${id}-phone">Mobile number</label><input id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="98xxx xxxxx" required pattern="[0-9+ ]{10,15}"></div>
    ${intent === 'redev'
      ? `<input type="hidden" name="project" value="Redevelopment"><div class="field"><label for="${id}-society">Society name and area</label><input id="${id}-society" name="society" placeholder="e.g. Shanti Apartments, Naranpura"></div>`
      : `<div class="field"><label for="${id}-project">Interested in</label><select id="${id}-project" name="project">${projectOptions(project)}</select></div>`}
    ${compact ? '' : `<div class="field"><label for="${id}-date">Preferred visit date</label><input id="${id}-date" name="date" type="date"></div>`}
    <label class="consent"><input type="checkbox" name="consent" required> I agree to be contacted by Gunatit Infrastructure on call, SMS or WhatsApp. <a href="/privacy">Privacy policy</a></label>
    ${utmFields}
    <button class="btn btn-sun" type="submit">${intent === 'brochure' ? 'Get the brochure' : intent === 'redev' ? 'Request a feasibility visit' : 'Book my site visit'}</button>
    <p class="form-msg" role="status" aria-live="polite"></p>
  </form>`;

const footer = () => `
  <footer class="site-foot">
    <div class="wrap foot-grid">
      <div class="foot-brand">
        <a href="/" class="brand">${logo}</a>
        <p class="foot-name">${esc(site.legalName)}</p>
        <p class="small">CIN ${site.cin}</p>
        <ul class="social" aria-label="Follow us">
          <li><a href="${site.instagram}" target="_blank" rel="noopener" aria-label="Gunatit on Instagram">${ICON_IG}</a></li>
          <li><a href="${site.facebook}" target="_blank" rel="noopener" aria-label="Gunatit on Facebook">${ICON_FB}</a></li>
        </ul>
      </div>
      <div>
        <h2 class="foot-h">Projects</h2>
        <ul>${projects.map((p) => `<li><a href="/projects/${p.slug}">${esc(p.name)}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h2 class="foot-h">Company</h2>
        <ul><li><a href="/about">About Gunatit</a></li><li><a href="/redevelopment">Redevelopment</a></li><li><a href="/contact">Contact</a></li><li><a href="/privacy">Privacy policy</a></li></ul>
      </div>
      <div>
        <h2 class="foot-h">Talk to us</h2>
        <ul class="contact-list"><li><a href="tel:+${site.phoneRaw}">${ICON_PH}<span>${site.phone}</span></a></li><li><a href="${wa('Hi Gunatit, I would like to know more about your projects.')}" target="_blank" rel="noopener">${ICON_WA}<span>WhatsApp ${site.whatsapp}</span></a></li><li><a href="mailto:${site.email}">${ICON_ML}<span>${site.email}</span></a></li></ul>
      </div>
    </div>
    <div class="wrap foot-legal">
      <p>All projects are registered with the Gujarat Real Estate Regulatory Authority. Registration numbers are shown on each project page and can be checked at <a href="https://gujrera.gujarat.gov.in/" target="_blank" rel="noopener">gujrera.gujarat.gov.in</a>. Images and plans are indicative and do not form part of any offer or contract.</p>
      <p class="demo-note">Concept website prepared by <a class="syn-credit" href="/pitch">${SYN}Synquera Technologies</a> for discussion with ${esc(site.legalName)} Details are compiled from public sources and are to be confirmed by the client.</p>
    </div>
  </footer>
  <div class="mobile-bar" aria-label="Quick contact">
    <a href="tel:+${site.phoneRaw}">Call</a>
    <a href="${wa('Hi Gunatit, I would like to know more about your projects.')}" target="_blank" rel="noopener">WhatsApp</a>
    <button type="button" data-open="visit">Site visit</button>
  </div>
  <a class="wa-float" href="${wa('Hi Gunatit, I would like to know more about your projects.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.6.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.3Z"/></svg></a>
  <dialog class="modal" id="modal-visit" aria-labelledby="mv-title">
    <form method="dialog" class="modal-x"><button aria-label="Close">×</button></form>
    <h2 id="mv-title">Book a site visit</h2>
    <p>Pick a project and a day. Our team will call to confirm a time and share the location on WhatsApp.</p>
    ${enquiryForm({ id: 'mv-form', intent: 'visit' })}
  </dialog>
  <dialog class="modal" id="modal-brochure" aria-labelledby="mb-title">
    <form method="dialog" class="modal-x"><button aria-label="Close">×</button></form>
    <h2 id="mb-title">Get the brochure</h2>
    <p>We'll send the brochure, floor plans and current price sheet to your WhatsApp.</p>
    ${enquiryForm({ id: 'mb-form', intent: 'brochure', compact: true })}
  </dialog>`;

const layout = ({ path, title, desc, body, active = '', schema = null, og = '' }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="https://gunatitinfrastructure.com${path}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
${og ? `<meta property="og:image" content="${esc(og)}">` : ''}
<meta name="theme-color" content="#10162C">
<script>try{if(sessionStorage.getItem("gt-nav")){document.documentElement.classList.add("arriving");sessionStorage.removeItem("gt-nav")}}catch(e){}</script>
<meta name="robots" content="noindex">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#10162C"/><path d="M8 34V14l12-8 12 8v20M14 34V20h12v14M20 20v14" fill="none" stroke="#EFA31D" stroke-width="2.4"/></svg>')}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Instrument+Sans:wght@400;500;600&family=Noto+Sans+Gujarati:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/style.css?v=${BUILD}">
${schema ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : ''}
</head>
<body>
<script>document.documentElement.classList.add('js');try{if(localStorage.getItem('gt-theme')==='brand')document.documentElement.dataset.theme='brand'}catch(e){}</script>
${demoBar}
${nav(active)}
<main id="main">
${body}
</main>
${footer()}
${chatbot}
<div class="curtain" aria-hidden="true"><span class="curtain-mark"><svg viewBox="0 0 40 40"><path d="M8 34V14l12-8 12 8v20" /><path d="M14 34V20h12v14" /><path d="M20 20v14" /></svg></span></div>
<script src="/assets/js/main.js?v=${BUILD}" defer></script>
</body>
</html>`;

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.legalName,
  url: 'https://gunatitinfrastructure.com/',
  email: site.email,
  telephone: site.phone,
  foundingDate: String(site.founded),
  address: { '@type': 'PostalAddress', streetAddress: site.salesOffice, addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' },
  sameAs: [site.instagram, site.facebook],
};

/* ------------------------------------------------------------------ */
/* Components                                                          */
/* ------------------------------------------------------------------ */
const statusPill = (p) => `<span class="pill ${p.statusKey}">${esc(p.status)}</span>`;

const redevChecker = (id) => `
  <form class="checker" id="${id}" data-checker>
    <div class="checker-grid">
      <div class="field"><label for="${id}-year">Year the building was completed</label><input id="${id}-year" name="year" type="number" inputmode="numeric" min="1950" max="2026" placeholder="e.g. 1994" required></div>
      <div class="field"><label for="${id}-flats">Number of flats in the society</label><input id="${id}-flats" name="flats" type="number" inputmode="numeric" min="2" max="2000" placeholder="e.g. 48" required></div>
      <div class="field"><label for="${id}-yes">Members already in favour</label><input id="${id}-yes" name="yes" type="number" inputmode="numeric" min="0" placeholder="e.g. 30"></div>
      <div class="field"><label for="${id}-area">Approximate plot area (sq yd)</label><input id="${id}-area" name="area" type="number" inputmode="numeric" min="0" placeholder="Optional"></div>
    </div>
    <button class="btn btn-sun" type="submit">Check eligibility</button>
    <div class="checker-out" role="status" aria-live="polite" hidden></div>
    <p class="fine">An indicative check based on the Gujarat Ownership Flats Act (redevelopment needs a building at least 25 years old, or declared unsafe, and the consent of 75% of members). It is not legal advice. Our team confirms eligibility after a site visit.</p>
  </form>`;

const emiCalc = () => `
  <form class="emi" data-emi aria-labelledby="emi-h">
    <h3 id="emi-h">Estimate your monthly EMI</h3>
    <div class="emi-row"><label for="emi-amt">Loan amount</label><output data-out="amt">₹ 75 L</output><input id="emi-amt" name="amt" type="range" min="1000000" max="20000000" step="100000" value="7500000"></div>
    <div class="emi-row"><label for="emi-rate">Interest rate</label><output data-out="rate">8.5%</output><input id="emi-rate" name="rate" type="range" min="6.5" max="12" step="0.05" value="8.5"></div>
    <div class="emi-row"><label for="emi-yrs">Tenure</label><output data-out="yrs">20 years</output><input id="emi-yrs" name="yrs" type="range" min="5" max="30" step="1" value="20"></div>
    <p class="emi-result">About <strong data-out="emi">₹ 65,087</strong> a month</p>
    <p class="fine">Indicative only. Actual EMI depends on your bank's offer.</p>
  </form>`;

/* ------------------------------------------------------------------ */
/* Pages                                                               */
/* ------------------------------------------------------------------ */
function home() {
  const ready = projects.filter((p) => p.statusKey === 'ready').length;
  const homesDelivered = 160 + 200 + 100; // Antilia + Antilia One + Antilia Anant (lowest published figure)
  const body = `
  <section class="hero" aria-labelledby="hero-h">
    <div class="hero-grid wrap">
      <div class="hero-copy">
        <h1 id="hero-h" data-i18n="hero.h" class="split">${'New homes in the neighbourhoods Ahmedabad already loves.'.split(' ').map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(' ')}</h1>
        <p class="lede" data-i18n="hero.p">We build and redevelop residential towers in Naranpura, Ghatlodia and Nava Vadaj, close to schools, the metro and the people you grew up with.</p>
        <div class="hero-cta">
          <a class="btn btn-sun" href="/projects" data-i18n="cta.projects">See our projects</a>
          <button class="btn btn-ghost" type="button" data-open="visit" data-i18n="cta.visit">Book a site visit</button>
        </div>
      </div>
      <div class="hero-art">${heroSkyline()}</div>
    </div>
    <ul class="hero-strip wrap" aria-label="Projects">
      ${projects.map((p) => `<li><a href="/projects/${p.slug}"><span class="hs-name">${esc(p.name)}</span><span class="hs-meta">${esc(p.locality)}, ${esc(p.configs.join(' and '))}</span>${statusPill(p)}</a></li>`).join('')}
    </ul>
  </section>

  <section class="intro wrap" aria-labelledby="intro-h">
    <div class="intro-grid">
      <h2 id="intro-h" class="statement">Since ${site.founded}, we have delivered <em class="num" data-count="${homesDelivered}">${homesDelivered}+</em> homes across <em class="num">${ready}</em> GujRERA-registered projects.</h2>
      <div class="intro-body">
        <p class="intro-lead">Two of them are redevelopments of ageing societies. Our next two, Zenith and Allure, are rising in Naranpura with Pacifica Companies.</p>
        <p>We work in the city's established western neighbourhoods, where families already have their schools, temples, doctors and relatives close by. Our buildings let them stay in that life and upgrade the home around it.</p>
        <p>Every project is registered with GujRERA, and every page on this site shows its registration number, so you can verify it yourself before you visit.</p>
      </div>
    </div>
  </section>

  ${spotlight()}

  <section class="rail" aria-labelledby="rail-h" data-rail>
    <div class="rail-sticky">
      <div class="rail-head wrap">
        <h2 id="rail-h" data-reveal>Our projects</h2>
        <p class="rail-count"><span data-rail-index>1</span> of ${projects.length}</p>
      </div>
      <div class="rail-track" data-rail-track>
        ${projects.map((p, i) => `
        <article class="panel">
          <a class="panel-media" href="/projects/${p.slug}" tabindex="-1" aria-hidden="true">${media(p, p.images[0], { eager: i === 0 })}</a>
          <div class="panel-body">
            ${statusPill(p)}
            <h3><a href="/projects/${p.slug}">${esc(p.name)}</a></h3>
            <p class="panel-loc">${esc(p.locality)}, Ahmedabad</p>
            <p>${esc(p.tagline)}.</p>
            <dl class="panel-facts">${p.facts.slice(0, 3).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
            <div class="panel-cta"><a class="btn btn-ink" href="/projects/${p.slug}">View ${esc(p.name)}</a><button class="btn btn-line" type="button" data-open="brochure" data-project="${p.slug}">Get brochure</button></div>
          </div>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <section class="redev-band" aria-labelledby="redev-h">
    <div class="wrap redev-grid">
      <div>
        <h2 id="redev-h" data-reveal>Is your society ready for redevelopment?</h2>
        <p class="lede">Antilia and Antilia One both began as older apartment buildings. If your society is 25 years or older, your members may be able to move into a new building with lifts, parking and more space, without leaving the neighbourhood.</p>
        <p>Answer four questions for an instant indication, then ask us for a free feasibility visit.</p>
        <a class="text-link" href="/redevelopment">How redevelopment with us works</a>
      </div>
      ${redevChecker('home-check')}
    </div>
  </section>

  <section class="map-sec wrap" aria-labelledby="map-h">
    <div class="map-copy">
      <h2 id="map-h" data-reveal>All five projects sit within a few kilometres of each other</h2>
      <p>Naranpura, Ghatlodia and Nava Vadaj are connected by the metro and close to Ashram Road, the Sabarmati riverfront and the old city. Select a project on the map to see where it is.</p>
      <ul class="map-list">${projects.map((p) => `<li><button type="button" data-pin="${p.slug}"><span class="dot ${p.statusKey}"></span>${esc(p.name)}<small>${esc(p.locality)}</small></button></li>`).join('')}</ul>
    </div>
    ${schematicMap()}
  </section>

  <section class="visit-sec" aria-labelledby="visit-h">
    <div class="wrap visit-grid">
      <div>
        <h2 id="visit-h" data-reveal>See a finished home before you decide</h2>
        <p class="lede">Three of our projects are ready to move into. Book a visit and our team will walk you through sample flats, the clubhouse and the neighbourhood.</p>
        <ul class="visit-ways">
          <li><a href="tel:+${site.phoneRaw}"><strong>Call</strong> ${site.phone}</a></li>
          <li><a href="${wa('Hi Gunatit, I would like to book a site visit.')}" target="_blank" rel="noopener"><strong>WhatsApp</strong> ${site.whatsapp}</a></li>
          <li><span><strong>Visit</strong> ${esc(site.salesOffice)}</span></li>
        </ul>
      </div>
      ${enquiryForm({ id: 'home-form', intent: 'visit' })}
    </div>
  </section>`;
  write('index.html', layout({ path: '/', title: 'Gunatit Infrastructure | Homes in Naranpura, Ghatlodia and Nava Vadaj, Ahmedabad', desc: 'Gunatit Infrastructure builds and redevelops homes in Ahmedabad: Zenith, Allure, Antilia Anant, Antilia One and Antilia. 2 to 5 BHK, RERA registered.', body, schema: orgSchema }));
}

function spotlight() {
  const z = projects.find((p) => p.slug === 'zenith');
  return `<section class="spot" aria-labelledby="spot-h" data-spot>
    <div class="spot-sticky">
      <div class="spot-frame">${media(z, z.images[0], { alt: 'Zenith towers on 132 Ft Ring Road, artist\'s impression' })}</div>
      <div class="spot-copy wrap">
        <span class="pill launch">Now launching</span>
        <h2 id="spot-h">Zenith</h2>
        <p class="lede">${esc(z.tagline)}, Naranpura. A joint project with Pacifica Companies.</p>
        <div class="hero-cta"><a class="btn btn-sun" href="/projects/zenith">Explore Zenith</a><button class="btn btn-ghost" type="button" data-open="brochure" data-project="zenith">Get brochure</button></div>
      </div>
    </div>
  </section>`;
}

function schematicMap() {
  // Project positions from their coordinates, projected into a simple box. Schematic only.
  const box = { lat: [23.052, 23.082], lon: [72.538, 72.582] };
  const W = 600, H = 460;
  const pt = ([la, lo]) => [((lo - box.lon[0]) / (box.lon[1] - box.lon[0])) * W, ((box.lat[1] - la) / (box.lat[1] - box.lat[0])) * H];
  const hoods = [['Naranpura', [23.0575, 72.5545]], ['Ghatlodia', [23.0775, 72.5445]], ['Nava Vadaj', [23.0700, 72.5655]], ['Ranip', [23.0805, 72.5685]]];
  const pins = projects.map((p) => {
    let [x, y] = pt(p.coords);
    if (p.slug === 'antilia') { x += 16; y += 6; }
    if (p.slug === 'antilia-one') { x -= 10; y -= 8; }
    return `<a href="/projects/${p.slug}" class="pin ${p.statusKey}" data-pin-target="${p.slug}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><circle r="16" class="halo"/><circle r="7"/><text x="14" y="${p.slug === 'antilia' ? 22 : -12}">${esc(p.name)}</text></a>`;
  }).join('');
  return `<figure class="map" data-reveal="wipe">
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Schematic map of the five project locations">
      <defs><pattern id="g" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" class="grid"/></pattern></defs>
      <rect width="${W}" height="${H}" fill="url(#g)"/>
      <path class="river" d="M560 0 C 540 90, 585 170, 555 260 S 575 400, 548 460" />
      <text class="river-t" x="570" y="210" transform="rotate(80 570 210)">Sabarmati</text>
      <path class="road" d="M0 300 C 160 296, 330 290, 600 270" /><text class="road-t" x="16" y="292">Naranpura to Akhbarnagar</text>
      <path class="metro" d="M80 0 C 200 120, 330 210, 520 460" /><text class="road-t" x="250" y="176" transform="rotate(42 250 176)">Metro line (indicative)</text>
      ${hoods.map(([n, c]) => { const [x, y] = pt(c); return `<text class="hood" x="${x.toFixed(0)}" y="${y.toFixed(0)}">${n}</text>`; }).join('')}
      ${pins}
    </svg>
    <figcaption>Schematic, not to scale. Exact locations open in Google Maps from each project page.</figcaption>
  </figure>`;
}

function projectsPage() {
  const body = `
  <section class="page-head wrap">
    <h1 data-reveal>Projects</h1>
    <p class="lede">Five projects in Ahmedabad's western neighbourhoods. Filter by what you are looking for.</p>
    <div class="filters" role="group" aria-label="Filter projects" data-filters>
      <button type="button" aria-pressed="true" data-f="all">All</button>
      <button type="button" aria-pressed="false" data-f="ready">Ready to move</button>
      <button type="button" aria-pressed="false" data-f="launch">New launch</button>
      <button type="button" aria-pressed="false" data-f="2 BHK">2 BHK</button>
      <button type="button" aria-pressed="false" data-f="3 BHK">3 BHK</button>
      <button type="button" aria-pressed="false" data-f="4 BHK">4 BHK and above</button>
      <button type="button" aria-pressed="false" data-f="redev">Redevelopment</button>
    </div>
  </section>
  <section class="wrap grid-projects" data-grid>
    ${projects.map((p) => `
    <article class="card" data-reveal="wipe" data-tags="${esc([p.statusKey, ...p.configs, p.redevelopment ? 'redev' : ''].join('|'))}">
      <a href="/projects/${p.slug}" class="card-link">
        ${media(p, p.images[0])}
        <div class="card-body">
          ${statusPill(p)}
          <h2>${esc(p.name)}</h2>
          <p class="card-loc">${esc(p.locality)}, ${esc(p.configs.join(' and '))}</p>
          <p>${esc(p.tagline)}.</p>
        </div>
      </a>
    </article>`).join('')}
    <p class="empty" hidden>No project matches this filter yet. <a href="/contact">Tell us what you are looking for</a> and we'll let you know when it launches.</p>
  </section>`;
  write('projects.html', layout({ path: '/projects', active: '/projects', title: 'Projects by Gunatit Infrastructure, Ahmedabad', desc: 'Zenith, Allure, Antilia Anant, Antilia One and Antilia: 2 to 5 BHK homes in Naranpura, Ghatlodia and Nava Vadaj.', body }));
}

function projectPage(p) {
  const others = projects.filter((q) => q.slug !== p.slug);
  const mapQ = encodeURIComponent(`${p.name} ${p.address}`);
  const reraShort = p.rera.split('/').slice(-2).join('/');
  const body = `
  <section class="p-hero">
    ${media(p, p.images[0], { cls: 'p-hero-media', eager: true })}
    <div class="p-hero-shade"></div>
    <div class="wrap p-hero-copy">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/projects">Projects</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.name)}</span></nav>
      ${statusPill(p)}${p.redevelopment ? '<span class="pill redev">Redevelopment</span>' : ''}
      <h1>${esc(p.name)}</h1>
      <p class="lede">${esc(p.tagline)}. ${esc(p.locality)}, Ahmedabad.</p>
      <div class="hero-cta">
        <button class="btn btn-sun" type="button" data-open="visit" data-project="${p.slug}">Book a site visit</button>
        <button class="btn btn-ghost" type="button" data-open="brochure" data-project="${p.slug}">Get brochure and price</button>
      </div>
    </div>
  </section>

  <div class="p-bar">
    <div class="wrap p-bar-row">
      <dl>${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      <p class="rera-chip"><span>GujRERA</span> <a href="https://gujrera.gujarat.gov.in/" target="_blank" rel="noopener" title="${esc(p.rera)}">${esc(reraShort)}</a></p>
    </div>
  </div>

  <section class="wrap p-overview">
    <div>
      <h2 data-reveal>About ${esc(p.name)}</h2>
      <p class="big">${esc(p.summary)}</p>
      ${p.partner ? `<p class="partner">${esc(p.partner)}.</p>` : ''}
      ${p.rating ? `<p class="rating"><strong>${p.rating.value}</strong> out of 5 from ${p.rating.count} reviews on ${esc(p.rating.source)}</p>` : ''}
      <p class="addr">${esc(p.address)}</p>
    </div>
    <figure class="compare" data-reveal="wipe" data-compare style="--pos:55%">
      <div class="compare-a">${fallbackArt(p, 0)}</div>
      <div class="compare-b">${media(p, p.images[1] || p.images[0])}</div>
      <input type="range" min="0" max="100" value="55" aria-label="Drag to compare the blueprint with the finished building" data-compare-range>
      <span class="compare-handle" aria-hidden="true"></span>
      <figcaption><span>Blueprint</span><span>${p.statusKey === 'launch' ? 'Render' : 'Built'}</span></figcaption>
    </figure>
  </section>

  <section class="wrap p-plans">
    <h2 data-reveal>Homes and sizes</h2>
    <table class="plans">
      <thead><tr><th scope="col">Home</th><th scope="col">Size</th><th scope="col"><span class="sr">Action</span></th></tr></thead>
      <tbody>${p.plans.map((pl) => `<tr><th scope="row">${esc(pl.type)}</th><td>${esc(pl.area)}</td><td><button class="btn btn-line sm" type="button" data-open="brochure" data-project="${p.slug}">Floor plan and price</button></td></tr>`).join('')}</tbody>
    </table>
    <p class="fine">Sizes are as published in public listings and the project brochure, and are to be confirmed against the GujRERA filing.</p>
  </section>

  <section class="p-gallery" aria-labelledby="gal-h">
    <div class="wrap"><h2 id="gal-h">Gallery</h2></div>
    <div class="gallery" data-gallery>
      ${p.images.map((src, i) => `<button type="button" class="g-item" data-src="${esc(src)}" aria-label="Open image ${i + 1} of ${p.images.length}">${media(p, src, { alt: `${p.name} image ${i + 1}` })}</button>`).join('')}
    </div>
  </section>

  <section class="wrap p-amen">
    <h2 data-reveal>Amenities</h2>
    <ul class="amen">${p.amenities.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
  </section>

  ${p.specs ? `<section class="wrap p-specs"><h2>Specifications</h2><div class="specs">${p.specs.map(([k, v], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(k)}</summary><p>${esc(v)}</p></details>`).join('')}</div></section>` : ''}

  <section class="wrap p-loc">
    <div>
      <h2 data-reveal>Location</h2>
      <ul class="conn">${p.connectivity.map(([k, v]) => `<li><span>${esc(k)}</span><strong>${esc(v)}</strong></li>`).join('')}</ul>
      <a class="btn btn-line" href="https://www.google.com/maps/search/?api=1&query=${mapQ}" target="_blank" rel="noopener">Open in Google Maps</a>
    </div>
    <div class="map-embed"><iframe title="Map showing ${esc(p.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${mapQ}&z=15&output=embed"></iframe></div>
  </section>

  <section class="wrap p-money">
    ${emiCalc()}
    <div class="p-enquire">
      <h2>Visit ${esc(p.name)}</h2>
      <p>Tell us when you'd like to come. We'll confirm on WhatsApp and share the exact location.</p>
      ${enquiryForm({ id: 'p-form', project: p.slug, intent: 'visit' })}
    </div>
  </section>

  <section class="wrap more">
    <h2 data-reveal>More of our projects</h2>
    <div class="more-grid">${others.slice(0, 3).map((q, i) => `<a data-reveal style="--rd:${i * 100}ms" class="more-item" href="/projects/${q.slug}">${media(q, q.images[0])}<span class="more-t">${esc(q.name)}</span><span class="more-m">${esc(q.locality)}, ${esc(q.status.toLowerCase())}</span></a>`).join('')}</div>
  </section>

  <dialog class="lightbox" data-lightbox aria-label="Image viewer"><form method="dialog"><button class="lb-x" aria-label="Close">×</button></form><img alt="" referrerpolicy="no-referrer"><button class="lb-prev" type="button" aria-label="Previous image">‹</button><button class="lb-next" type="button" aria-label="Next image">›</button></dialog>`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ApartmentComplex',
    name: `${p.name} by Gunatit Infrastructure`,
    description: p.summary,
    address: { '@type': 'PostalAddress', streetAddress: p.address, addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' },
    geo: { '@type': 'GeoCoordinates', latitude: p.coords[0], longitude: p.coords[1] },
    image: p.images[0],
  };
  write(`projects/${p.slug}.html`, layout({ path: `/projects/${p.slug}`, active: '/projects', title: `${p.name}, ${p.locality} | ${p.configs.join(' and ')} by Gunatit Infrastructure`, desc: `${p.name} in ${p.locality}, Ahmedabad: ${p.configs.join(' and ')} homes, ${p.status.toLowerCase()}. GujRERA ${p.rera}.`, body, schema, og: p.images[0] }));
}

function redevPage() {
  const body = `
  <section class="page-head wrap narrow">
    <h1 data-reveal>Redevelopment for housing societies</h1>
    <p class="lede">Many of Ahmedabad's apartment buildings from the 1980s and 1990s now need constant repair, have no lifts and too little parking. Redevelopment replaces the old building with a new one on the same land, and members move back into larger, safer homes.</p>
  </section>
  <section class="wrap redev-proof">
    ${['antilia', 'antilia-one'].map((s) => { const p = projects.find((q) => q.slug === s); return `<a data-reveal="wipe" class="proof" href="/projects/${p.slug}">${media(p, p.images[0])}<div><h2>${esc(p.name)}</h2><p>${esc(p.summary.split('. ')[0])}.</p></div></a>`; }).join('')}
  </section>
  <section class="wrap steps-sec" aria-labelledby="steps-h">
    <h2 id="steps-h">How it works, step by step</h2>
    <ol class="steps">${redevSteps.map((s, i) => `<li data-reveal style="--rd:${i * 90}ms"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>
  </section>
  <section class="redev-band">
    <div class="wrap redev-grid">
      <div>
        <h2>Check your society in a minute</h2>
        <p class="lede">An instant indication for committee members. Share the result with your society and ask for a free feasibility visit.</p>
      </div>
      ${redevChecker('redev-check')}
    </div>
  </section>
  <section class="wrap faq" aria-labelledby="faq-h">
    <h2 id="faq-h">Questions committees ask us</h2>
    ${[
      ['Do all members need to agree?', 'No. Under the Gujarat Ownership Flats Act, redevelopment of a society that is at least 25 years old, or declared unsafe by the authority, can go ahead with the consent of 75% of members. We still meet every member, because a project goes better when everyone understands the offer.'],
      ['Where do we live during construction?', 'Rent for the construction period is part of the agreement, along with the timeline. The exact terms are set out in the written offer to your society.'],
      ['Will our new flats be bigger?', 'That depends on your plot and the FSI that can be used. Our feasibility study shows what each member receives before anyone signs.'],
      ['Who handles the approvals?', 'We do: plan approvals, RERA registration and the development agreement, with every document shared with your committee.'],
    ].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
  </section>
  <section class="visit-sec">
    <div class="wrap visit-grid">
      <div><h2>Talk to our redevelopment team</h2><p class="lede">Committee members can request a free, no-obligation feasibility visit. We'll walk the building and share an indicative offer.</p></div>
      ${enquiryForm({ id: 'redev-form', project: '', intent: 'redev', compact: true })}
    </div>
  </section>`;
  write('redevelopment.html', layout({ path: '/redevelopment', active: '/redevelopment', title: 'Society redevelopment in Ahmedabad | Gunatit Infrastructure', desc: 'Redevelopment of 25+ year old housing societies in Ahmedabad. Check eligibility and request a free feasibility visit.', body }));
}

function aboutPage() {
  const body = `
  <section class="page-head wrap narrow">
    <h1 data-reveal>About Gunatit</h1>
    <p class="lede">We were founded in Ahmedabad in ${site.founded}. We build and redevelop residential towers in the city's established western neighbourhoods, for families who want a new home without leaving the area they know.</p>
  </section>
  <section class="wrap about-vals">
    <div><h2>Close to the life you have</h2><p>Naranpura, Ghatlodia and Nava Vadaj already have the schools, hospitals, temples and markets families rely on. We choose land there instead of on the city's edge.</p></div>
    <div><h2>Redevelopment, done openly</h2><p>Two of our five projects replaced ageing apartment buildings. We share feasibility, approvals and timelines with every member, not only the committee.</p></div>
    <div><h2>Registered and verifiable</h2><p>Every project shows its GujRERA registration number on this site, so buyers can check it themselves.</p></div>
  </section>
  <section class="wrap timeline-sec" aria-labelledby="tl-h">
    <h2 id="tl-h">Our journey so far</h2>
    <ol class="timeline">${timeline.map((t, i) => `<li data-reveal style="--rd:${i * 70}ms"><span class="tl-year">${t.year}</span><p>${esc(t.text)}</p></li>`).join('')}</ol>
  </section>
  <section class="wrap leaders" aria-labelledby="ld-h">
    <h2 id="ld-h">Leadership</h2>
    <ul class="leader-list">${site.directors.map((d, i) => `<li data-reveal="wipe" style="--rd:${i * 120}ms">${d.photo ? `<img src="${esc(d.photo)}" alt="${esc(d.name)}">` : `<span class="mono" aria-hidden="true">${d.initials}</span>`}<h3>${esc(d.name)}</h3><p>${esc(d.role)}</p></li>`).join('')}</ul>
    <p class="fine">Directors as filed with the Ministry of Corporate Affairs. Profiles and photographs to be added.</p>
  </section>`;
  write('about.html', layout({ path: '/about', active: '/about', title: 'About Gunatit Infrastructure, Ahmedabad', desc: 'Gunatit Infrastructure Pvt. Ltd., founded in 2018, builds and redevelops homes in Naranpura, Ghatlodia and Nava Vadaj.', body, schema: orgSchema }));
}

function contactPage() {
  const body = `
  <section class="page-head wrap narrow"><h1>Contact</h1><p class="lede">Call, WhatsApp or visit our sales office near the Nirnay Nagar underpass.</p></section>
  <section class="wrap contact-grid">
    <div class="contact-ways">
      <div><h2>Sales</h2><p><a class="ic" href="tel:+${site.phoneRaw}">${ICON_PH}${site.phone}</a></p><p><a class="ic wa-ic" href="${wa('Hi Gunatit, I have a question.')}" target="_blank" rel="noopener">${ICON_WA}WhatsApp ${site.whatsapp}</a></p><p><a class="ic" href="mailto:${site.email}">${ICON_ML}${site.email}</a></p></div>
      <div><h2>Sales office</h2><p>${esc(site.salesOffice)}</p></div>
      <div><h2>Registered office</h2><p>${esc(site.registeredOffice)}</p></div>
    </div>
    ${enquiryForm({ id: 'c-form', intent: 'visit' })}
  </section>
  <section class="wrap"><div class="map-embed wide"><iframe title="Map of the Gunatit sales office" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent('Trisha Hospital Nirnay Nagar Ghatlodia Ahmedabad')}&z=15&output=embed"></iframe></div></section>`;
  write('contact.html', layout({ path: '/contact', active: '/contact', title: 'Contact Gunatit Infrastructure', desc: 'Call, WhatsApp or visit Gunatit Infrastructure in Ahmedabad.', body }));
}

function privacyPage() {
  const body = `<section class="page-head wrap narrow prose"><h1>Privacy policy</h1>
  <p class="lede">This page explains what we collect when you contact us through this website, and how we use it.</p>
  <h2>What we collect</h2><p>When you fill in a form we receive your name, mobile number, the project you're interested in and any date or message you add. We also record which page and advertising campaign brought you to the site.</p>
  <h2>How we use it</h2><p>Only to respond to your enquiry: to call or message you about the project, share brochures and arrange site visits. We do not sell your details.</p>
  <h2>Your choices</h2><p>You can ask us to stop contacting you or delete your details at any time by writing to <a href="mailto:${site.email}">${site.email}</a>.</p>
  <p class="fine">Draft for the concept site. The final policy is to be reviewed by our legal advisor.</p></section>`;
  write('privacy.html', layout({ path: '/privacy', title: 'Privacy policy | Gunatit Infrastructure', desc: 'How Gunatit Infrastructure handles enquiries made through this website.', body }));
}

function pitchPage() {
  const rows = [
    ['A website that loads', 'The current domain shows a certificate error or a parked page', 'Fast, secure site on a global CDN'],
    ['One page per project', 'None', 'Five project pages with RERA, sizes, amenities, map and gallery'],
    ['Zenith and Allure on Gunatit\'s own site', 'Only on Pacifica\'s and brokers\' websites', 'Launch pages and a Zenith spotlight, ready for ads'],
    ['Redevelopment enquiries', 'None', 'Eligibility checker and committee enquiry flow'],
    ['WhatsApp-first contact', 'Phone numbers differ between sources', 'One number everywhere, sticky mobile bar'],
    ['Brochure and price requests', 'Only through portals', 'Brochure gated behind a short form'],
    ['Lead source tracking', 'Not possible', 'UTM capture on every form'],
    ['Gujarati', 'None', 'English and ગુજરાતી toggle'],
  ];
  const body = `<section class="page-head wrap narrow prose">
    <h1>What this concept site does for Gunatit</h1>
    <p class="lede">Prepared by Synquera Technologies for the meeting with Gunatit Infrastructure. Everything on this site is drawn from public sources and is to be confirmed with the Gunatit team.</p>
    <h2>What we found on 29 November 2026</h2>
    <ul>
      <li>gunatitinfrastructure.com does not show a company website. HTTPS fails with a certificate error and HTTP serves a parked page with advertising trackers.</li>
      <li>Buyers searching for Antilia, Antilia One or Antilia Anant land on portals such as 99acres, MagicBricks, Housing.com, Square Yards and Houssed, several of which show their own phone numbers for site visits.</li>
      <li>The brand appears under different names: Gunatit Infrastructure, Gunatit Developers and Gunatit Builders. One directory lists the company as a ready-mix concrete dealer.</li>
      <li>Zenith and Allure, the two new launches with Pacifica, are promoted on the partner's website and on broker pages, not on Gunatit's own.</li>
      <li>Instagram @gunatitinfra has had no posts since November 2022.</li>
      <li>Antilia Anant has a 4.3 star Google rating from 39 reviews, a strong asset that the brand does not use today.</li>
    </ul>
  </section>
  <section class="wrap"><table class="plans pitch"><thead><tr><th scope="col">Capability</th><th scope="col">Today</th><th scope="col">In this concept</th></tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></section>
  <section class="page-head wrap narrow prose">
    <h2>Suggested next steps</h2>
    <ol>
      <li><strong>Website, 2 to 3 weeks.</strong> This site on the gunatitinfrastructure.com domain with original renders, verified content, GA4, Google Tag Manager, Meta Pixel, working forms and a fixed company email.</li>
      <li><strong>Zenith and Allure launch campaigns.</strong> Google Search and Meta lead campaigns pointed at the two launch pages, with monthly cost-per-lead and site-visit reporting.</li>
      <li><strong>Redevelopment pipeline.</strong> Targeted outreach to older societies in Naranpura, Ghatlodia and Nava Vadaj, with leads from the eligibility checker going straight to the team.</li>
    </ol>
    <p class="fine">We don't promise specific lead numbers. Targets are set after a 30-day baseline with tracking in place.</p>
  </section>`;
  write('pitch.html', layout({ path: '/pitch', title: 'Concept notes | Synquera for Gunatit Infrastructure', desc: 'What the concept website adds for Gunatit Infrastructure.', body }));
}

function notFound() {
  const body = `<section class="page-head wrap narrow"><h1>This page isn't here</h1><p class="lede">The link may be old or mistyped. Try the project list, or call us on <a href="tel:+${site.phoneRaw}">${site.phone}</a>.</p><p><a class="btn btn-ink" href="/projects">See all projects</a></p></section>`;
  write('404.html', layout({ path: '/404', title: 'Page not found | Gunatit Infrastructure', desc: 'Page not found.', body }));
}

home();
projectsPage();
projects.forEach(projectPage);
redevPage();
aboutPage();
contactPage();
privacyPage();
pitchPage();
notFound();
write('robots.txt', 'User-agent: *\nDisallow: /\n# Concept demo: not for indexing\n');
console.log(`Built ${projects.length + 9} pages into ./public`);
