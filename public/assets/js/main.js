/* Gunatit Infrastructure concept site, interactions. No dependencies. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const WA = '917572868868';
  const store = {
    get(k) { try { return sessionStorage.getItem(k) || localStorage.getItem(k); } catch { return null; } },
    set(k, v, persist) { try { (persist ? localStorage : sessionStorage).setItem(k, v); } catch { /* storage unavailable */ } },
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mobile drawer ---------- */
  const burger = $('[data-burger]');
  const drawer = $('#drawer');
  burger?.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!open));
    drawer.hidden = open;
  });

  /* ---------- English / Gujarati ---------- */
  const gu = {
    'nav.projects': 'પ્રોજેક્ટ્સ',
    'nav.redev': 'રીડેવલપમેન્ટ',
    'nav.about': 'અમારા વિશે',
    'nav.contact': 'સંપર્ક',
    'cta.visit': 'સાઇટ વિઝિટ બુક કરો',
    'cta.projects': 'અમારા પ્રોજેક્ટ્સ જુઓ',
    'hero.h': 'અમદાવાદના ગમતા વિસ્તારોમાં નવાં ઘર.',
    'hero.p': 'અમે નારણપુરા, ઘાટલોડિયા અને નવા વાડજમાં રહેણાંક ટાવર બનાવીએ છીએ અને રીડેવલપ કરીએ છીએ, શાળા, મેટ્રો અને આપના સ્વજનોની નજીક.',
  };
  const en = {};
  $$('[data-i18n]').forEach((el) => { en[el.dataset.i18n] = el.textContent; });
  const applyLang = (lang) => {
    document.documentElement.lang = lang;
    const dict = lang === 'gu' ? gu : en;
    $$('[data-i18n]').forEach((el) => { const t = dict[el.dataset.i18n]; if (t) el.textContent = t; });
    $$('[data-lang-toggle]').forEach((b) => {
      b.classList.toggle('is-gu', lang === 'gu');
      b.setAttribute('aria-label', lang === 'gu' ? 'Switch language to English' : 'Switch language to Gujarati');
    });
  };
  if (store.get('lang') === 'gu') applyLang('gu');
  $$('[data-lang-toggle]').forEach((b) => b.addEventListener('click', () => {
    const next = document.documentElement.lang === 'gu' ? 'en' : 'gu';
    applyLang(next); store.set('lang', next, true);
  }));

  /* ---------- UTM capture (kept for the session) ---------- */
  const params = new URLSearchParams(location.search);
  ['utm_source', 'utm_medium', 'utm_campaign'].forEach((k) => { if (params.get(k)) store.set(k, params.get(k)); });
  $$('form[data-enquiry]').forEach((f) => {
    ['utm_source', 'utm_medium', 'utm_campaign'].forEach((k) => { if (f.elements[k]) f.elements[k].value = store.get(k) || (k === 'utm_source' ? 'direct' : ''); });
    if (f.elements.page) f.elements.page.value = location.pathname;
    if (f.elements.date) f.elements.date.min = new Date().toISOString().slice(0, 10);
  });

  /* ---------- modals ---------- */
  const slugToName = (slug) => {
    const opt = $$('#mv-form-project option').find((o) => o.value.toLowerCase().replace(/\s+/g, '-') === slug);
    return opt ? opt.value : '';
  };
  $$('[data-open]').forEach((btn) => btn.addEventListener('click', () => {
    const dlg = $(`#modal-${btn.dataset.open}`);
    if (!dlg) return;
    const sel = dlg.querySelector('select[name="project"]');
    if (sel && btn.dataset.project) sel.value = slugToName(btn.dataset.project) || sel.value;
    dlg.showModal();
  }));
  $$('dialog.modal').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));

  /* ---------- enquiry forms (demo: no backend, hand off to WhatsApp) ---------- */
  $$('form[data-enquiry]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = f.querySelector('.form-msg');
    const name = f.elements.name; const phone = f.elements.phone; const consent = f.elements.consent;
    [name, phone].forEach((i) => i.removeAttribute('aria-invalid'));
    const digits = phone.value.replace(/\D/g, '');
    let err = '';
    if (!name.value.trim()) { err = 'Please enter your name.'; name.setAttribute('aria-invalid', 'true'); name.focus(); }
    else if (digits.length < 10) { err = 'Please enter a 10-digit mobile number.'; phone.setAttribute('aria-invalid', 'true'); phone.focus(); }
    else if (!consent.checked) { err = 'Please tick the box so our team can contact you.'; consent.focus(); }
    if (err) { msg.textContent = err; msg.className = 'form-msg err'; return; }

    const intent = f.dataset.intent;
    const project = f.elements.project?.value || '';
    const date = f.elements.date?.value || '';
    const lines = {
      visit: `Hi Gunatit, I'm ${name.value.trim()}. I'd like to book a site visit for ${project}${date ? ' on ' + date : ''}.`,
      brochure: `Hi Gunatit, I'm ${name.value.trim()}. Please send me the brochure and price sheet for ${project}.`,
      redev: `Hi Gunatit, I'm ${name.value.trim()}. I'd like a feasibility visit for our society's redevelopment${f.elements.society?.value ? ' (' + f.elements.society.value.trim() + ')' : ''}.`,
    };
    const done = {
      visit: ['Site visit requested', 'Our team will call you to confirm a time.'],
      brochure: ['Brochure requested', 'We will send it to your WhatsApp shortly.'],
      redev: ['Feasibility visit requested', 'Our redevelopment team will call you to arrange it.'],
    }[intent];
    // In production this posts to the CRM / Sheets / email endpoint with the UTM fields.
    console.info('[demo] lead captured', Object.fromEntries(new FormData(f)));
    f.innerHTML = `<div class="form-done"><h3>${done[0]}</h3><p>${done[1]} If you'd like a faster reply, continue on WhatsApp.</p><a class="btn btn-sun" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(lines[intent])}">Continue on WhatsApp</a></div>`;
  }));

  /* ---------- redevelopment checker ---------- */
  $$('form[data-checker]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const out = f.querySelector('.checker-out');
    const year = +f.elements.year.value; const flats = +f.elements.flats.value;
    const yes = f.elements.yes.value === '' ? null : +f.elements.yes.value; const area = +f.elements.area.value;
    const now = new Date().getFullYear();
    if (!year || year < 1900 || year > now || !flats) {
      out.hidden = false;
      out.innerHTML = '<p class="no">Enter the year your building was completed and the number of flats to see a result.</p>';
      return;
    }
    const age = now - year;
    const need = Math.ceil(flats * 0.75);
    const items = [];
    const ageOk = age >= 25;
    items.push(ageOk
      ? `<li class="ok">Your building is about ${age} years old, which meets the 25-year requirement.</li>`
      : `<li class="no">Your building is about ${age} years old. It reaches 25 years in ${year + 25}, or sooner if the authority declares it unsafe.</li>`);
    let consentOk = null;
    if (yes !== null) {
      consentOk = yes >= need;
      items.push(consentOk
        ? `<li class="ok">${yes} of ${flats} members in favour is above the 75% needed (${need}).</li>`
        : `<li class="no">You need ${need} of ${flats} members in favour. That is ${need - Math.min(yes, need)} more than today.</li>`);
    } else {
      items.push(`<li>You will need at least ${need} of ${flats} members to consent.</li>`);
    }
    if (area) items.push(`<li>A plot of about ${area.toLocaleString('en-IN')} sq yd will be assessed for permissible FSI in our feasibility study.</li>`);
    const verdict = ageOk && consentOk !== false
      ? 'Your society looks like a good candidate for redevelopment'
      : ageOk ? 'Eligible by age, consent is the next step' : 'Not yet eligible by age';
    out.hidden = false;
    out.innerHTML = `<h3>${verdict}</h3><ul>${items.join('')}</ul><button type="button" class="btn btn-sun sm" data-redev-cta>Request a free feasibility visit</button>`;
    out.querySelector('[data-redev-cta]').addEventListener('click', () => {
      const target = $('#redev-form');
      if (target) { target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); target.querySelector('input')?.focus({ preventScroll: true }); return; }
      const dlg = $('#modal-visit');
      dlg.querySelector('select[name="project"]').value = 'Redevelopment';
      dlg.showModal();
    });
  }));

  /* ---------- pinned horizontal project rail ---------- */
  const rail = $('[data-rail]');
  if (rail) {
    const track = $('[data-rail-track]', rail);
    const idx = $('[data-rail-index]', rail);
    const panels = $$('.panel', track);
    const mq = window.matchMedia('(min-width: 901px)');
    let dist = 0;
    const headH = () => parseInt(getComputedStyle(document.documentElement).getPropertyValue('--head-h')) || 72;
    const view = () => window.innerHeight - headH();
    const measure = () => {
      if (!mq.matches) { rail.style.height = ''; track.style.transform = ''; return; }
      dist = Math.max(0, track.scrollWidth - window.innerWidth);
      rail.style.height = `${view() + dist}px`;
      onScroll();
    };
    const onScroll = () => {
      if (!mq.matches) return;
      const top = rail.getBoundingClientRect().top - headH();
      const p = Math.min(1, Math.max(0, -top / (rail.offsetHeight - view() || 1)));
      track.style.transform = `translate3d(${-p * dist}px,0,0)`;
      idx.textContent = String(Math.min(panels.length, Math.round(p * (panels.length - 1)) + 1));
    };
    let ticking = false;
    window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(() => { onScroll(); ticking = false; }); ticking = true; } }, { passive: true });
    window.addEventListener('resize', measure);
    mq.addEventListener('change', measure);
    window.addEventListener('load', measure);
    measure();
    // keyboard users: bring a focused panel into view
    track.addEventListener('focusin', (e) => {
      if (!mq.matches) return;
      const i = panels.indexOf(e.target.closest('.panel'));
      if (i < 0) return;
      const y = rail.offsetTop + (i / Math.max(1, panels.length - 1)) * (rail.offsetHeight - view());
      window.scrollTo({ top: y - headH(), behavior: 'auto' });
    });
    // mobile: update counter on swipe
    track.addEventListener('scroll', () => {
      if (mq.matches) return;
      const w = panels[0].offsetWidth;
      idx.textContent = String(Math.min(panels.length, Math.round(track.scrollLeft / w) + 1));
    }, { passive: true });
  }

  /* ---------- schematic map ---------- */
  $$('[data-pin]').forEach((b) => {
    const pin = $(`[data-pin-target="${b.dataset.pin}"]`);
    const on = (v) => { b.classList.toggle('on', v); pin?.classList.toggle('on', v); };
    b.addEventListener('mouseenter', () => on(true));
    b.addEventListener('mouseleave', () => on(false));
    b.addEventListener('focus', () => on(true));
    b.addEventListener('blur', () => on(false));
    b.addEventListener('click', () => { location.href = `/projects/${b.dataset.pin}`; });
    pin?.addEventListener('mouseenter', () => on(true));
    pin?.addEventListener('mouseleave', () => on(false));
  });

  /* ---------- project filters ---------- */
  const filters = $('[data-filters]');
  if (filters) {
    const cards = $$('[data-grid] .card');
    const empty = $('[data-grid] .empty');
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', filters).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      let shown = 0;
      cards.forEach((c) => {
        const ok = b.dataset.f === 'all' || c.dataset.tags.split('|').includes(b.dataset.f);
        c.hidden = !ok; if (ok) shown++;
      });
      empty.hidden = shown > 0;
    });
  }

  /* ---------- blueprint vs built slider ---------- */
  $$('[data-compare]').forEach((fig) => {
    const r = $('[data-compare-range]', fig);
    const set = () => fig.style.setProperty('--pos', `${r.value}%`);
    r.addEventListener('input', set); set();
  });

  /* ---------- gallery lightbox ---------- */
  const lb = $('[data-lightbox]');
  if (lb) {
    const items = $$('[data-gallery] .g-item');
    const img = $('img', lb);
    let i = 0;
    const show = (n) => { i = (n + items.length) % items.length; img.src = items[i].dataset.src; img.alt = items[i].getAttribute('aria-label'); };
    items.forEach((b, n) => b.addEventListener('click', () => { if (b.querySelector('.media.is-fallback')) return; show(n); lb.showModal(); }));
    $('.lb-prev', lb).addEventListener('click', () => show(i - 1));
    $('.lb-next', lb).addEventListener('click', () => show(i + 1));
    lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  }

  /* ---------- EMI calculator ---------- */
  $$('[data-emi]').forEach((f) => {
    const inr = (n) => '₹ ' + Math.round(n).toLocaleString('en-IN');
    const lakh = (n) => (n >= 1e7 ? `₹ ${(n / 1e7).toFixed(2).replace(/\.?0+$/, '')} Cr` : `₹ ${Math.round(n / 1e5)} L`);
    const calc = () => {
      const P = +f.elements.amt.value; const rate = +f.elements.rate.value; const yrs = +f.elements.yrs.value;
      const r = rate / 1200; const n = yrs * 12;
      const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      $('[data-out="amt"]', f).textContent = lakh(P);
      $('[data-out="rate"]', f).textContent = `${rate.toFixed(2).replace(/0$/, '')}%`;
      $('[data-out="yrs"]', f).textContent = `${yrs} years`;
      $('[data-out="emi"]', f).textContent = inr(emi);
    };
    f.addEventListener('input', calc); calc();
  });

  /* =========================================================
     Motion layer (v2)
     ========================================================= */
  // page transition curtain
  const curtain = $('.curtain');
  if (curtain && !reduced) {
    if (document.documentElement.classList.contains('arriving')) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        document.documentElement.classList.remove('arriving');
        curtain.classList.add('leave');
        setTimeout(() => curtain.classList.remove('leave'), 700);
      }));
    }
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const url = new URL(a.href, location.href);
      if (a.target === '_blank' || url.origin !== location.origin || a.hasAttribute('download')) return;
      if (url.pathname === location.pathname && url.hash) return;
      e.preventDefault();
      curtain.classList.add('cover');
      try { sessionStorage.setItem('gt-nav', '1'); } catch { /* ignore */ }
      setTimeout(() => { location.href = url.href; }, 560);
    });
    window.addEventListener('pageshow', (e) => { if (e.persisted) curtain.classList.remove('cover', 'leave'); });
  }

  // scroll reveals + count-up
  const countUp = (el) => {
    const target = +el.dataset.count; const t0 = performance.now(); const dur = 1400;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur); const v = Math.round(target * (1 - Math.pow(1 - k, 3)));
      el.textContent = `${v}${k === 1 ? '+' : ''}`;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const revealEls = $$('[data-reveal]');
  const counters = $$('[data-count]');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      if (en.target.dataset.count) countUp(en.target);
      io.unobserve(en.target);
    }), { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    // Wipe elements are fully clipped before they reveal, so they are checked by position instead of by IntersectionObserver.
    let wipes = [];
    revealEls.forEach((el) => { if (el.dataset.reveal === 'wipe') wipes.push(el); else io.observe(el); });
    const checkWipes = () => {
      const lim = window.innerHeight * 0.9;
      wipes = wipes.filter((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < lim && r.bottom > 0) { el.classList.add('in'); return false; }
        return true;
      });
      if (!wipes.length) window.removeEventListener('scroll', checkWipes);
    };
    if (wipes.length) { window.addEventListener('scroll', checkWipes, { passive: true }); window.addEventListener('resize', checkWipes); checkWipes(); }
    counters.forEach((el) => { el.textContent = '0'; io.observe(el); });
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  // scroll-linked effects: Zenith spotlight, project hero parallax, rail image drift
  const spot = $('[data-spot]');
  const pHeroImg = $('.p-hero-media img');
  const railImgs = $$('.panel-media .media img');
  const desktop = window.matchMedia('(min-width: 901px)');
  const onScrollFx = () => {
    if (reduced) return;
    const vh = window.innerHeight;
    if (spot && desktop.matches) {
      const r = spot.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (spot.offsetHeight - vh) * 1.25));
      spot.style.setProperty('--p', p.toFixed(4));
    }
    if (pHeroImg) {
      const y = Math.min(window.scrollY, vh);
      pHeroImg.style.setProperty('--py', `${(y * 0.28).toFixed(1)}px`);
    }
    if (railImgs.length && desktop.matches) {
      railImgs.forEach((img) => {
        const b = img.parentNode.getBoundingClientRect();
        const off = (b.left + b.width / 2 - window.innerWidth / 2) / window.innerWidth;
        img.style.setProperty('--px', `${(-off * 60).toFixed(1)}px`);
      });
    }
  };
  let fxTick = false;
  window.addEventListener('scroll', () => { if (!fxTick) { requestAnimationFrame(() => { onScrollFx(); fxTick = false; }); fxTick = true; } }, { passive: true });
  window.addEventListener('resize', onScrollFx);
  onScrollFx();
})();

// demo chatbot: scripted replies, no network
(() => {
  const root = document.querySelector('[data-chat]');
  if (!root) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const panel = root.querySelector('.chat-panel');
  const fab = root.querySelector('.chat-fab');
  const log = root.querySelector('.chat-log');
  const data = JSON.parse(document.getElementById('chat-data').textContent);
  const set = (open) => {
    panel.hidden = !open;
    fab.setAttribute('aria-expanded', String(open));
    root.classList.toggle('open', open);
    if (open) panel.querySelector('.chat-chips button').focus();
    else fab.focus();
  };
  root.querySelectorAll('[data-chat-toggle]').forEach((b) => b.addEventListener('click', () => set(panel.hidden)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) set(false); });
  const add = (cls, html) => {
    const p = document.createElement('p');
    p.className = 'msg ' + cls;
    p.innerHTML = html;
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
    return p;
  };
  root.querySelectorAll('[data-chat-q]').forEach((b) => b.addEventListener('click', () => {
    const item = data[Number(b.dataset.chatQ)];
    add('me', item.q);
    const typing = add('bot typing', '<i></i><i></i><i></i>');
    setTimeout(() => {
      typing.remove();
      const m = add('bot', item.a);
      m.querySelectorAll('[data-open]').forEach((x) => x.addEventListener('click', () => {
        set(false);
        const dlg = document.getElementById('modal-' + x.dataset.open);
        if (dlg && dlg.showModal) dlg.showModal();
      }));
    }, reduced ? 0 : 650);
  }));
})();

// demo colour switch: original marigold (default) vs Gunatit logo red
(() => {
  const btn = document.querySelector('[data-theme-toggle]');
  if (!btn) return;
  const root = document.documentElement;
  const paint = () => {
    const brand = root.dataset.theme === 'brand';
    btn.textContent = brand ? 'Colours: Gunatit red' : 'Colours: Original';
    btn.setAttribute('aria-pressed', String(brand));
  };
  btn.addEventListener('click', () => {
    const brand = root.dataset.theme !== 'brand';
    if (brand) root.dataset.theme = 'brand'; else delete root.dataset.theme;
    try { localStorage.setItem('gt-theme', brand ? 'brand' : 'original'); } catch { /* storage unavailable */ }
    paint();
  });
  paint();
})();

// header: soft shadow once the page scrolls
(() => {
  const head = document.querySelector('[data-head]');
  if (!head) return;
  const set = () => head.classList.toggle('is-scrolled', window.scrollY > 8);
  set();
  window.addEventListener('scroll', set, { passive: true });
})();
