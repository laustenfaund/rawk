/* rawk: shared parts for every page.
   - the header and footer (written once here, placed on every page)
   - how a rock card looks
   - the hover effects
   Each page's <body> says which page it is, for example <body class="page-shop" data-page="shop">. */

(function () {
  const RAWK = (window.RAWK = {});

  /* ---------- cart: a list of rock numbers kept in this visitor's browser only.
     Nothing is sent anywhere and no payment is taken. ---------- */
  RAWK.cart = {
    get() { try { return JSON.parse(localStorage.getItem('rawk-cart')) || []; } catch (e) { return []; } },
    set(list) { try { localStorage.setItem('rawk-cart', JSON.stringify(list)); } catch (e) {} RAWK.cart.updateCount(); },
    add(number) { const l = RAWK.cart.get(); if (!l.includes(number)) l.push(number); RAWK.cart.set(l); },
    remove(number) { RAWK.cart.set(RAWK.cart.get().filter(n => n !== number)); },
    has(number) { return RAWK.cart.get().includes(number); },
    updateCount() {
      const a = document.querySelector('[data-page-link="cart"]');
      if (!a) return;
      const text = 'Cart (' + RAWK.cart.get().length + ')';
      a._chars = null;
      a.textContent = text;
      if (RAWK.bindOne) RAWK.bindOne(a);
    },
  };

  /* ---------- header (top of every page) ---------- */
  const HEADER = `
<header class="band band-head">
  <div class="wrap">
    <div class="topline"><span class="plate">Est. 1982</span><span class="plate">Each piece one of one</span></div>
    <div class="headbar plate">
      <a class="logo" href="index.html">rawk</a>
      <nav class="main" aria-label="Main">
        <a class="fx" href="shop.html" data-page-link="shop" data-retype>Shop</a>
        <a class="fx" href="about.html" data-page-link="about" data-retype>About</a>
        <a class="fx" href="care.html" data-page-link="care" data-retype>Care</a>
        <a class="fx" href="cart.html" data-page-link="cart" data-retype>Cart (0)</a>
      </nav>
    </div>
  </div>
</header>`;

  /* ---------- footer (bottom of every page) ---------- */
  const FOOTER = `
<footer class="band band-foot">
  <div class="wrap">
    <div class="foot plate">
      <div>
        <h3>Newsletter</h3>
        <form class="signup" id="signup">
          <label for="email" class="sr">Email</label>
          <input id="email" type="email" placeholder="Email address">
          <button type="submit" id="signup-btn">Sign up</button>
        </form>
      </div>
      <div>
        <h3>Contact</h3>
        <div class="foot-links">
          <a class="fx" href="about.html#contact" data-retype>Contact</a>
          <a class="fx" href="faq.html" data-retype>FAQ</a>
          <a class="fx" href="faq.html#shipping" data-retype>Shipping &amp; Returns</a>
        </div>
      </div>
      <div>
        <h3>Elsewhere</h3>
        <div class="foot-links">
          <a class="fx" href="#" data-retype>Instagram</a>
          <a class="fx" href="#" data-retype>Journal</a>
        </div>
      </div>
      <div class="small">© rawk · All rawks reserved</div>
    </div>
  </div>
</footer>`;

  /* ---------- order totals (cart and checkout) ----------
     Any unknown price or shipping makes that figure "—". */
  RAWK.money = v => (v == null ? '$—' : '$' + Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));

  /* ---------- measurements ----------
     Inches show as whole numbers and fractions to the nearest 1/16 (2 1/2 in).
     Weight is kept in ounces and shown as pounds and ounces (1 lb 4 oz). */
  RAWK.frac = (v, den) => {
    let w = Math.floor(v), n = Math.round((v - w) * den), d = den;
    if (n === den) { w++; n = 0; }
    while (n && n % 2 === 0 && d % 2 === 0) { n /= 2; d /= 2; }
    return ((w ? String(w) : '') + (n ? (w ? ' ' : '') + n + '/' + d : '')) || '0';
  };
  RAWK.inches = v => (v == null ? '—' : RAWK.frac(v, 16));
  RAWK.weight = oz => {
    if (oz == null) return '—';
    let lb = Math.floor(oz / 16), r = Math.round((oz - lb * 16) * 4) / 4;
    if (r === 16) { lb++; r = 0; }
    const parts = [];
    if (lb) parts.push(lb + ' lb');
    if (r || !lb) parts.push(RAWK.frac(r, 4) + ' oz');
    return parts.join(' ');
  };
  RAWK.cartRocks = () => {
    const nums = RAWK.cart.get();
    const all = nums.map(n => (window.ROCKS || []).find(r => r.number === n)).filter(Boolean);
    return { ok: all.filter(r => !r.sold), gone: all.filter(r => r.sold) };
  };
  RAWK.totals = rocks => {
    if (!rocks.length) return { subtotal: 0, shipping: 0, total: 0 };
    const prices = rocks.map(r => r.price);
    const subtotal = prices.includes(null) ? null : prices.reduce((a, b) => a + b, 0);
    const ship = rocks.map(r => (window.SHIPPING || {})[r.size] ?? null);
    const shipping = ship.includes(null) ? null : Math.max(...ship);
    const total = subtotal == null || shipping == null ? null : subtotal + shipping;
    return { subtotal, shipping, total };
  };

  /* ---------- rock card (Shop grid, home page Featured) ---------- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  RAWK.price = r => RAWK.money(r.price);

  /* photos: images/rocks/A-001-1.jpg (1200 x 1500) and A-001-1-sm.jpg (600 x 750) */
  RAWK.photoBox = (r, ratio, sizes) => {
    if (r.photos && r.photos.length) {
      const f = esc(r.photos[0]), sm = f.replace(/\.jpg$/, '-sm.jpg');
      return `<div class="photo"><img src="images/rocks/${sm}" srcset="images/rocks/${sm} 600w, images/rocks/${f} 1200w" sizes="${sizes || '(max-width: 560px) 50vw, 300px'}" loading="lazy" decoding="async" alt="rawk No. ${esc(r.number)}, ${esc(r.name)}" style="width:100%;height:100%;object-fit:cover;display:block"></div>`;
    }
    return `<div class="photo" role="img" aria-label="Photo placeholder: rawk No. ${esc(r.number)}">
        <svg class="cross" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true"><line x1="0" y1="0" x2="100" y2="100"/><line x1="100" y1="0" x2="0" y2="100"/></svg>
        <span class="tag">Photo · ${ratio}</span>
      </div>`;
  };

  RAWK.cardHTML = r => `
    <a class="card plate${r.sold ? ' sold' : ''}" href="product.html?rock=${encodeURIComponent(r.number)}" data-size="${esc(r.size)}">
      <div class="photo-wrap">
        ${RAWK.photoBox(r, '4:5')}
        ${r.sold ? '<span class="sold-mark">Sold</span>' : ''}
      </div>
      <div class="label">
        <span class="no">No. ${esc(r.number)}</span><span class="title" data-retype-card>${esc(r.name)}</span>
        <span class="size">${esc(r.size)}</span><span class="price">${r.sold ? 'Sold' : (r.price == null ? '' : RAWK.price(r))}</span>
      </div>
    </a>`;

  /* ---------- text effects ----------
     prep():      splits text into one span per letter (words kept together so lines wrap normally)
     blurIn():    letters come into focus one after another (home tagline on load)
     wave:        letters near the mouse rise off the page (links and buttons)
     disintegrate: letters scatter and fade when a link to another page is clicked */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function prep(el) {
    if (el._chars) return;
    const text = el.textContent;
    el.textContent = '';
    const sr = document.createElement('span');
    sr.className = 'sr';
    sr.textContent = text;
    el.appendChild(sr);
    el._chars = [];
    let word = null;
    [...text].forEach((c, i) => {
      if (c === ' ') { word = null; el.appendChild(document.createTextNode(' ')); return; }
      if (!word) {
        word = document.createElement('span');
        word.className = 'wd';
        word.setAttribute('aria-hidden', 'true');
        el.appendChild(word);
      }
      if (!word.textContent && /^rawks?\b/i.test(text.slice(i))) word.classList.add('rawk');
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = c;
      s.style.setProperty('--i', i);
      word.appendChild(s);
      el._chars.push(s);
    });
  }

  RAWK.blurIn = (el) => { prep(el); if (!reduce) el.classList.add('blurin'); };

  /* zone: the area the mouse moves over; getChars: the letters that rise */
  function wave(zone, getChars) {
    if (reduce || zone._wave) return;
    zone._wave = true;
    const lift = (c, l) => {
      c.style.setProperty('--l', l);
      c.style.textShadow = l ? `0 ${(l * .32).toFixed(3)}em ${(l * .3).toFixed(3)}em rgba(0,0,0,${(l * .45).toFixed(3)})` : '';
    };
    zone.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      (getChars() || []).forEach(c => {
        const r = c.getBoundingClientRect();
        const sigma = parseFloat(getComputedStyle(c).fontSize) * 1.5;
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.6;
        const l = Math.exp(-(dx * dx + dy * dy) / (2 * sigma * sigma));
        lift(c, l < .02 ? 0 : +l.toFixed(3));
      });
    });
    zone.addEventListener('pointerleave', () => (getChars() || []).forEach(c => lift(c, 0)));
  }

  RAWK.bindOne = (el) => {
    prep(el);
    wave(el, () => el._chars);
  };
  RAWK.bindEffects = (root) => {
    (root || document).querySelectorAll('[data-retype]').forEach(RAWK.bindOne);
    (root || document).querySelectorAll('.card, .group').forEach(card => {
      const t = card.querySelector('[data-retype-card]');
      if (!t) return;
      prep(t);
      wave(card, () => t._chars);
    });
  };

  /* disintegrate on click, then go to the page */
  document.addEventListener('click', e => {
    if (reduce || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.search === location.search) return; /* same page */
    const t = a._chars ? a : a.querySelector('[data-retype-card]');
    if (!t || !t._chars) return;
    e.preventDefault();
    t._chars.forEach(c => {
      c.style.setProperty('--dx', ((Math.random() - .5) * 1.4).toFixed(2) + 'em');
      c.style.setProperty('--dy', (-.3 - Math.random() * 1.2).toFixed(2) + 'em');
      c.style.setProperty('--dr', ((Math.random() - .5) * 80).toFixed(0) + 'deg');
      c.style.setProperty('--dd', (Math.random() * 160).toFixed(0) + 'ms');
    });
    t.classList.add('dust');
    setTimeout(() => { location.href = a.href; }, 560);
  });
  /* coming back with the Back button: put the letters back */
  window.addEventListener('pageshow', e => {
    if (e.persisted) document.querySelectorAll('.dust').forEach(el => el.classList.remove('dust'));
  });

  /* ---------- "rawk" is never capitalized ----------
     Every "rawk"/"rawks" in the page's text is shown in lowercase, even inside
     labels the style sets in capitals. Runs again whenever the page adds text. */
  const RAWK_WORD = /\brawks?\b/gi;
  function lowerRawk(root) {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => {
        const p = n.parentElement;
        if (!p || p.closest('script, style, .rawk, .sr, .ch') || !/\brawks?\b/i.test(n.data)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walk.nextNode()) nodes.push(walk.currentNode);
    nodes.forEach(n => {
      const frag = document.createDocumentFragment();
      let last = 0;
      n.data.replace(RAWK_WORD, (m, at) => {
        if (at > last) frag.appendChild(document.createTextNode(n.data.slice(last, at)));
        const span = document.createElement('span');
        span.className = 'rawk';
        span.textContent = m.toLowerCase();
        frag.appendChild(span);
        last = at + m.length;
      });
      if (last < n.data.length) frag.appendChild(document.createTextNode(n.data.slice(last)));
      n.replaceWith(frag);
    });
  }
  RAWK.lowerRawk = lowerRawk;

  /* ---------- put the header and footer on the page ---------- */
  const head = document.getElementById('site-header');
  const foot = document.getElementById('site-footer');
  if (head) head.outerHTML = HEADER;
  if (foot) foot.outerHTML = FOOTER;

  const page = document.body.dataset.page;
  document.querySelectorAll('[data-page-link]').forEach(a => {
    if (a.dataset.pageLink === page) a.setAttribute('aria-current', 'page');
  });

  /* newsletter: layout only, nothing is sent */
  const form = document.getElementById('signup');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = document.getElementById('signup-btn');
    btn.textContent = 'Coming soon';
    setTimeout(() => { btn.textContent = 'Sign up'; }, 1600);
  });

  /* hover effects start once the page's own script has added its content */
  document.addEventListener('DOMContentLoaded', () => {
    RAWK.cart.updateCount();
    RAWK.bindEffects();
    lowerRawk(document.body);
    new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => {
      if (n.nodeType === 1) lowerRawk(n);
      else if (n.nodeType === 3 && n.parentElement) lowerRawk(n.parentElement);
    }))).observe(document.body, { childList: true, subtree: true });
  });
})();
