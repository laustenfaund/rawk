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
      a._chars = null; a._running = false;
      a.textContent = text;
      if (RAWK.bindOne) RAWK.bindOne(a);
    },
  };

  /* ---------- header (top of every page) ---------- */
  const HEADER = `
<header class="band band-head">
  <div class="wrap">
    <div class="topline"><span class="plate">Est. ____</span><span class="plate">Each piece one of one</span></div>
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
      <div class="small">© rawk · Small print goes here</div>
    </div>
  </div>
</footer>`;

  /* ---------- order totals (cart and checkout) ----------
     Any unknown price or shipping makes that figure "—". */
  RAWK.money = v => (v == null ? '$—' : '$' + (Math.round(v * 100) / 100).toFixed(v % 1 ? 2 : 0));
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
  RAWK.price = r => (r.price == null ? '$—' : '$' + r.price);

  RAWK.photoBox = (r, ratio) => r.photos && r.photos.length
    ? `<div class="photo"><img src="images/rocks/${esc(r.photos[0])}" alt="Rock No. ${esc(r.number)}, ${esc(r.name)}" style="width:100%;height:100%;object-fit:cover;display:block"></div>`
    : `<div class="photo" role="img" aria-label="Photo placeholder: rock No. ${esc(r.number)}">
        <svg class="cross" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true"><line x1="0" y1="0" x2="100" y2="100"/><line x1="100" y1="0" x2="0" y2="100"/></svg>
        <span class="tag">Photo · ${ratio}</span>
      </div>`;

  RAWK.cardHTML = r => `
    <a class="card plate${r.sold ? ' sold' : ''}" href="product.html?rock=${encodeURIComponent(r.number)}" data-size="${esc(r.size)}">
      <div class="photo-wrap">
        ${RAWK.photoBox(r, '4:5')}
        ${r.sold ? '<span class="sold-mark">Sold</span>' : ''}
      </div>
      <div class="label">
        <span class="no">No. ${esc(r.number)}</span><span class="title" data-retype-card>${esc(r.name)}</span>
        <span class="size">${esc(r.size)}</span><span class="price">${r.sold ? 'Sold' : RAWK.price(r)}</span>
      </div>
    </a>`;

  /* ---------- retype effect: letters hide and reappear in place, so nothing changes size ---------- */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function prep(el) {
    if (el._chars) return;
    const text = el.textContent;
    el.textContent = '';
    const sr = document.createElement('span');
    sr.className = 'sr';
    sr.textContent = text;
    el.appendChild(sr);
    el._chars = [...text].map(c => {
      const s = document.createElement('span');
      s.className = 'ch';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = c;
      el.appendChild(s);
      return s;
    });
  }
  function retype(el, speed) {
    if (reduce || el._running || !el._chars.length) return;
    el._running = true;
    const chars = el._chars;
    chars.forEach(c => { c.style.visibility = 'hidden'; c.classList.remove('cur'); });
    let i = 0;
    const t = setInterval(() => {
      if (i > 0) chars[i - 1].classList.remove('cur');
      chars[i].style.visibility = 'visible';
      chars[i].classList.add('cur');
      i++;
      if (i >= chars.length) {
        clearInterval(t);
        setTimeout(() => { chars[chars.length - 1].classList.remove('cur'); el._running = false; }, 450);
      }
    }, speed);
  }
  RAWK.typeOn = (el, speed) => { prep(el); retype(el, speed || 28); };
  RAWK.bindOne = (el) => {
    if (el._chars) return;
    prep(el);
    if (el._bound) return;
    el._bound = true;
    const go = () => retype(el, 38);
    el.addEventListener('mouseenter', go);
    el.addEventListener('focus', go);
  };
  RAWK.bindEffects = (root) => {
    (root || document).querySelectorAll('[data-retype]').forEach(RAWK.bindOne);
    (root || document).querySelectorAll('.card').forEach(card => {
      const t = card.querySelector('[data-retype-card]');
      if (!t || t._chars) return;
      prep(t);
      const go = () => retype(t, 55);
      card.addEventListener('mouseenter', go);
      card.addEventListener('focus', go);
    });
  };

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
  document.addEventListener('DOMContentLoaded', () => { RAWK.cart.updateCount(); RAWK.bindEffects(); });
})();
