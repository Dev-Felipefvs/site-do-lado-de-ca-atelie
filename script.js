(() => {
  'use strict';
  const P = window.PRODUTOS || [];
  const CATS = window.CATEGORIAS || [];
  const WA = window.WHATSAPP;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const byRef = Object.fromEntries(P.map(p => [p.ref, p]));
  const img = (n, sm) => `img/${n}${sm ? '-sm' : ''}.jpg`;
  const price = p => p.preco || 'Consultar no WhatsApp';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const waLink = msg => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  const store = {
    get: (k) => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  let bag = store.get('dlc-bag').filter(r => byRef[r]);
  let favs = store.get('dlc-favs').filter(r => byRef[r]);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* mensagens fixas */
  const msgs = {
    geral: 'Olá! Vi o site do Do Lado de Cá e quero saber mais sobre as peças.',
    custom: 'Olá! Vi no site e quero customizar uma peça minha.'
  };
  $$('[data-wa]').forEach(a => { a.href = waLink(msgs[a.dataset.wa] || msgs.geral); });
  const wantMsg = p => `Olá! Tenho interesse na peça "${p.nome}" (Ref. ${p.ref}) que vi no site. Está disponível?`;

  /* ---------- card ---------- */
  const card = p => {
    const fav = favs.includes(p.ref);
    const alt = p.fotos[1] ? `<img class="alt" src="${img(p.fotos[1], 1)}" alt="" loading="lazy">` : '';
    return `<article class="card" data-ref="${p.ref}">
      <div class="card__media">
        <span class="card__selo">${esc(p.selo)}</span>
        <img src="${img(p.fotos[0], 1)}" alt="${esc(p.nome)}" loading="lazy" width="600" height="750">${alt}
        <button class="card__fav" type="button" data-fav="${p.ref}" aria-pressed="${fav}" aria-label="Favoritar ${esc(p.nome)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20Z"/></svg></button>
      </div>
      <div class="card__body">
        <span class="card__ref">REF. ${p.ref}</span>
        <h3 class="card__name"><button type="button" data-open="${p.ref}">${esc(p.nome)}</button></h3>
        <p class="card__price">${esc(price(p))}</p>
        <div class="card__actions">
          <a class="btn btn--dark" href="${waLink(wantMsg(p))}" target="_blank" rel="noopener">Quero esta</a>
          <button class="btn btn--line" type="button" data-add="${p.ref}">Na sacola</button>
        </div>
      </div>
    </article>`;
  };

  /* ---------- lançamentos ---------- */
  const track = $('#trackL');
  track.innerHTML = P.filter(p => p.novo).map(card).join('');
  const step = () => (track.firstElementChild?.getBoundingClientRect().width || 300) + 20;
  $('#prevL').onclick = () => track.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' });
  $('#nextL').onclick = () => track.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' });

  /* ---------- loja com filtros ---------- */
  let cat = 'todas', onlyFav = false, q = '';
  const filters = $('#filters');
  filters.innerHTML = CATS.map(c => `<button class="chip" type="button" data-chip="${c.id}" aria-pressed="${c.id === 'todas'}">${c.nome}</button>`).join('')
    + `<button class="chip chip--fav" type="button" data-chip="fav" aria-pressed="false">Favoritos</button>`;
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const render = () => {
    const nq = norm(q.trim());
    const list = P.filter(p => (cat === 'todas' || p.cat === cat) && (!onlyFav || favs.includes(p.ref))
      && (!nq || norm(`${p.nome} ${p.desc} ${p.ref} ${p.cat}`).includes(nq)));
    $('#grid').innerHTML = list.map(card).join('');
    $('#empty').hidden = list.length > 0;
    $('#shopCount').textContent = `${list.length} ${list.length === 1 ? 'peça' : 'peças'}`;
    $$('[data-chip]').forEach(b => b.setAttribute('aria-pressed', b.dataset.chip === 'fav' ? onlyFav : (b.dataset.chip === cat)));
  };
  filters.addEventListener('click', e => {
    const b = e.target.closest('[data-chip]'); if (!b) return;
    if (b.dataset.chip === 'fav') onlyFav = !onlyFav; else cat = b.dataset.chip;
    render();
  });
  $('#clearFilters').onclick = () => { cat = 'todas'; onlyFav = false; q = ''; $('#buscaInput').value = ''; render(); };
  const goShop = () => $('#loja').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  $$('[data-cat]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault(); cat = a.dataset.cat; onlyFav = false; render(); closeAll(); goShop();
  }));
  render();

  /* ---------- favoritos e sacola ---------- */
  const badges = () => {
    const f = $('#favCount'), b = $('#bagCount');
    f.textContent = favs.length; f.hidden = !favs.length;
    b.textContent = bag.length; b.hidden = !bag.length;
  };
  const toggleFav = ref => {
    favs = favs.includes(ref) ? favs.filter(r => r !== ref) : [...favs, ref];
    store.set('dlc-favs', favs); badges();
    $$(`[data-fav="${ref}"]`).forEach(b => b.setAttribute('aria-pressed', favs.includes(ref)));
    if (modalRef === ref) $('#pmFav').setAttribute('aria-pressed', favs.includes(ref));
    if (onlyFav) render();
  };
  const toast = (html) => {
    const t = $('#toast'); t.innerHTML = html; t.classList.add('on');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3200);
  };
  const addBag = ref => {
    if (!bag.includes(ref)) { bag.push(ref); store.set('dlc-bag', bag); }
    badges(); renderBag();
    toast(`"${esc(byRef[ref].nome)}" está na sacola. <button type="button" id="toastBag">Ver sacola</button>`);
    $('#toastBag').onclick = () => open('sacola');
  };
  const renderBag = () => {
    $('#bagList').innerHTML = bag.map(r => { const p = byRef[r]; return `<li class="bag__item">
      <img src="${img(p.fotos[0], 1)}" alt="" width="72" height="90">
      <div><p>${esc(p.nome)}</p><small>REF. ${p.ref} · ${esc(price(p))}</small></div>
      <button class="bag__rm" type="button" data-rm="${p.ref}">Tirar</button></li>`; }).join('');
    $('#bagEmpty').hidden = bag.length > 0;
    $('#bagFoot').hidden = bag.length === 0;
  };
  $('#bagList').addEventListener('click', e => {
    const b = e.target.closest('[data-rm]'); if (!b) return;
    bag = bag.filter(r => r !== b.dataset.rm); store.set('dlc-bag', bag); badges(); renderBag();
  });
  $('#sendBag').onclick = () => {
    const lines = bag.map(r => `• ${byRef[r].nome} (Ref. ${r})`).join('\n');
    const note = $('#bagNote').value.trim();
    const msg = `Olá! Vi no site do Do Lado de Cá e tenho interesse nestas peças:\n${lines}${note ? `\n\nObservação: ${note}` : ''}\n\nEstão disponíveis?`;
    window.open(waLink(msg), '_blank', 'noopener');
  };
  badges(); renderBag();

  /* ---------- cliques globais ---------- */
  document.addEventListener('click', e => {
    const f = e.target.closest('[data-fav]'); if (f) { e.preventDefault(); toggleFav(f.dataset.fav); return; }
    const a = e.target.closest('[data-add]'); if (a) { addBag(a.dataset.add); return; }
    const o = e.target.closest('[data-open]'); if (o) { openModal(o.dataset.open); }
  });

  /* ---------- modal do produto ---------- */
  const dlg = $('#pmodal');
  let modalRef = null, lastFocus = null;
  const setPhoto = (p, i) => {
    $('#pmImg').src = img(p.fotos[i]); $('#pmImg').alt = `${p.nome}, foto ${i + 1}`;
    $$('#pmThumbs button').forEach((b, j) => b.setAttribute('aria-current', j === i));
  };
  const openModal = ref => {
    const p = byRef[ref]; if (!p) return;
    modalRef = ref; lastFocus = document.activeElement;
    $('#pmName').textContent = p.nome; $('#pmRef').textContent = `Ref. ${p.ref}`;
    $('#pmSelo').textContent = p.selo; $('#pmPrice').textContent = price(p); $('#pmDesc').textContent = p.desc;
    $('#pmWa').href = waLink(wantMsg(p));
    $('#pmFav').setAttribute('aria-pressed', favs.includes(ref));
    $('#pmThumbs').innerHTML = p.fotos.length > 1 ? p.fotos.map((n, i) => `<button type="button" data-i="${i}" aria-label="Foto ${i + 1}"><img src="${img(n, 1)}" alt=""></button>`).join('') : '';
    setPhoto(p, 0);
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
  };
  $('#pmThumbs').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) setPhoto(byRef[modalRef], +b.dataset.i); });
  $('#pmFav').onclick = () => toggleFav(modalRef);
  $('#pmBag').onclick = () => { addBag(modalRef); };
  const closeModal = () => { if (dlg.open) dlg.close(); };
  $('#pmClose').onclick = closeModal;
  dlg.addEventListener('click', e => { if (e.target === dlg) closeModal(); });
  dlg.addEventListener('close', () => { document.body.style.overflow = ''; modalRef = null; lastFocus && lastFocus.focus && lastFocus.focus(); });

  /* ---------- gavetas (menu e sacola) ---------- */
  const scrim = $('#scrim');
  const btnOf = { menu: $('#btnMenu'), sacola: $('#btnSacola') };
  function open(id) {
    closeModal(); closeAll(true);
    const d = $('#' + id); d.hidden = false; scrim.hidden = false;
    requestAnimationFrame(() => { d.classList.add('on'); scrim.classList.add('on'); });
    btnOf[id]?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    setTimeout(() => d.querySelector('[data-close]')?.focus(), 60);
  }
  function closeAll(instant) {
    $$('.drawer.on').forEach(d => {
      d.classList.remove('on');
      if (instant) d.hidden = true; else setTimeout(() => { if (!d.classList.contains('on')) d.hidden = true; }, 450);
    });
    scrim.classList.remove('on'); setTimeout(() => { if (!scrim.classList.contains('on')) scrim.hidden = true; }, instant ? 0 : 350);
    Object.values(btnOf).forEach(b => b.setAttribute('aria-expanded', 'false'));
    if (!dlg.open) document.body.style.overflow = '';
  }
  $('#btnMenu').onclick = () => open('menu');
  $('#btnSacola').onclick = () => open('sacola');
  scrim.onclick = () => closeAll();
  $$('[data-close]').forEach(b => b.onclick = () => closeAll());
  $$('#menu a[href^="#"]:not([data-cat])').forEach(a => a.addEventListener('click', () => closeAll()));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

  /* ---------- busca e favoritos do header ---------- */
  const busca = $('#busca'), bi = $('#buscaInput');
  $('#btnBusca').onclick = () => {
    busca.hidden = !busca.hidden;
    $('#btnBusca').setAttribute('aria-expanded', !busca.hidden);
    if (!busca.hidden) bi.focus();
  };
  let bt;
  bi.addEventListener('input', () => {
    clearTimeout(bt);
    bt = setTimeout(() => { q = bi.value; cat = 'todas'; render(); goShop(); }, 280);
  });
  bi.addEventListener('keydown', e => { if (e.key === 'Enter') { q = bi.value; render(); goShop(); } });
  $('#btnFav').onclick = () => {
    if (!favs.length) { toast('Toque no coração de uma peça para guardar nos favoritos.'); return; }
    onlyFav = true; cat = 'todas'; render(); goShop();
  };

  /* ---------- hero: zoom, sombra e frases pelo scroll ---------- */
  const hero = $('#hero');
  const phs = $$('.hero__ph img'), copy = $('.hero__copy'), shade = $('.hero__shade'), beats = $$('.beat');
  const mq = matchMedia('(min-width: 901px)');
  let ticking = false, lastP = -1;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const frame = () => {
    ticking = false;
    if (reduce || !mq.matches) return;
    const r = hero.getBoundingClientRect();
    const total = hero.offsetHeight - innerHeight;
    const p = clamp(-r.top / (total || 1), 0, 1);
    if (Math.abs(p - lastP) < 0.001) return; lastP = p;
    phs.forEach((im, i) => {
      const dir = i % 2 ? -1 : 1;
      im.style.transform = `translate3d(0, ${dir * p * 3}%, 0) scale(${1.02 + p * 0.13})`;
    });
    shade.style.opacity = (0.75 + p * 0.25).toFixed(3);
    const c = clamp((p - 0.08) / 0.18, 0, 1);
    copy.style.opacity = (1 - c).toFixed(3);
    copy.style.transform = `translate3d(0, ${-c * 40}px, 0)`;
    copy.style.pointerEvents = c > 0.5 ? 'none' : '';
    beats.forEach(b => {
      const f = +b.dataset.from, t = +b.dataset.to;
      const fadeIn = clamp((p - f) / 0.08, 0, 1), fadeOut = clamp((t - p) / 0.08, 0, 1);
      const o = Math.min(fadeIn, fadeOut);
      b.style.opacity = o.toFixed(3);
      b.style.transform = `translate3d(0, ${(1 - fadeIn) * 18}px, 0)`;
    });
    // no fim, a chamada volta
    const end = clamp((p - 0.9) / 0.1, 0, 1);
    if (end > 0) { copy.style.opacity = end.toFixed(3); copy.style.transform = 'none'; copy.style.pointerEvents = ''; }
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { lastP = -1; onScroll(); });
  mq.addEventListener?.('change', () => {
    lastP = -1;
    if (!mq.matches) { phs.forEach(i => i.style.transform = ''); copy.removeAttribute('style'); shade.removeAttribute('style'); beats.forEach(b => b.removeAttribute('style')); }
    onScroll();
  });
  frame();

  /* ---------- entrada suave das seções ---------- */
  if (!reduce && 'IntersectionObserver' in window) {
    const els = $$('.sec__head, .cats__list, .campaign__text, .duo__copy, .trends__list, .about__txt, .about__ph, .faq__list, .final > *, .perks__list');
    els.forEach(el => el.classList.add('reveal'));
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
  }
  $('#ano').textContent = new Date().getFullYear();
})();
