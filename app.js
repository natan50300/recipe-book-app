(() => {
  'use strict';

  /* ---------- Constants ---------- */
  const STORE_KEY = 'recipe-book.v1';

  // Main categories, each with its sub-categories. A recipe stores both:
  // `category` (main) and `type` (sub).
  const CATEGORIES = [
    { name: 'קינוחים', icon: '🍰', img: 'images/cat-cakes.jpg', subs: [
      { name: 'עוגות', img: 'images/cat-cakes.jpg' },
      { name: 'עוגיות', img: 'images/cat-cookies.jpg' },
      { name: 'קינוחי בצק', img: 'images/cat-dough.jpg' },
      { name: 'מאפים מתוקים', img: 'images/cat-pastries.jpg' },
      { name: 'קינוחים קרים', img: 'images/cat-cold.jpg' },
      { name: 'קינוחים חמים', img: 'images/cat-hot.jpg' },
      'עוגות גבינה', 'טארטים ופאי', 'מוסים ופודינגים', 'גלידות וסורבה', 'ממתקים ושוקולד'] },
    { name: 'מאפים ולחמים', icon: '🥖', img: 'images/cat-pastries.jpg', subs: [
      'לחמים', 'חלות', 'פיתות ולאפות', 'לחמניות', 'בורקסים', 'פשטידות וקישים',
      'פיצות ופוקאצ׳ות', 'מאפי שמרים מלוחים', 'קרקרים ומלוחים'] },
    { name: 'מרקים', icon: '🍲', img: 'images/cat-soups.jpg', subs: [
      'מרקי ירקות', 'מרקי קטניות', 'מרק עוף וציר', 'מרקי בשר', 'מרקי קרם', 'מרקי דגים', 'מרקים קרים'] },
    { name: 'תבשילים', icon: '🥘', img: 'images/cat-stews.jpg', subs: [
      'תבשילי בשר', 'תבשילי עוף', 'תבשילי קטניות', 'תבשילי ירקות', 'חמין וקדרות',
      'ממולאים', 'קארי ותבשילים אסייתיים', 'תבשילי דגים'] },
    { name: 'מטוגנים', icon: '🍳', img: 'images/cat-fried.jpg', subs: [
      'שניצלים ומצופים', 'לביבות', 'פלאפל', 'קציצות מטוגנות', 'צ׳יפס וטוגנים',
      'טמפורה', 'סופגניות ומתוקים מטוגנים', 'מאפים מטוגנים'] },
    { name: 'בשר', icon: '🥩', img: 'images/cat-meat.jpg', subs: [
      'צלי ובשר בתנור', 'על האש וגריל', 'קציצות', 'בשר טחון', 'סטייקים', 'נקניקים ומעושנים'] },
    { name: 'עוף', icon: '🍗', img: 'images/cat-chicken.jpg', subs: [
      'עוף בתנור', 'עוף על האש', 'חזה עוף', 'כרעיים ושוקיים', 'עוף שלם', 'הודו', 'קציצות עוף'] },
    { name: 'דגים', icon: '🐟', img: 'images/cat-fish.jpg', subs: [
      'דגים בתנור', 'דגים מטוגנים', 'דגים ברוטב', 'דגים על הגריל', 'סלטי דגים'] },
    { name: 'פסטה ואטריות', icon: '🍝', img: 'images/cat-pasta.jpg', subs: [
      'פסטה ברוטב', 'פסטה אפויה', 'לזניה', 'ניוקי ורביולי', 'אטריות אסייתיות'] },
    { name: 'אורז ודגנים', icon: '🍚', img: 'images/cat-grains.jpg', subs: [
      'אורז', 'ריזוטו', 'קוסקוס', 'פתיתים', 'בורגול', 'קינואה', 'מג׳דרה'] },
    { name: 'סלטים', icon: '🥗', img: 'images/cat-salads.jpg', subs: [
      'סלטי ירקות', 'סלטי עלים', 'סלטי קטניות ודגנים', 'סלטים מבושלים', 'סלטי פירות'] },
    { name: 'ירקות ותוספות', icon: '🥦', img: 'images/cat-sides.jpg', subs: [
      'ירקות בתנור', 'ירקות מוקפצים', 'תפוחי אדמה ופירה', 'ירקות מאודים', 'קטניות'] },
    { name: 'ביצים וארוחת בוקר', icon: '🥞', img: 'images/cat-breakfast.jpg', subs: [
      'שקשוקה', 'חביתות ופריטטות', 'פנקייקים ווופלים', 'דייסות וגרנולה', 'כריכים וטוסטים'] },
    { name: 'ממרחים ורטבים', icon: '🫙', img: 'images/cat-spreads.jpg', subs: [
      'חומוס וטחינה', 'ממרחי ירקות', 'ממרחי גבינה', 'ממרחים מתוקים', 'רטבים', 'מטבלים'] },
    { name: 'משקאות', icon: '🥤', img: 'images/cat-drinks.jpg', subs: [
      'שייקים', 'מיצים ולימונדות', 'משקאות חמים', 'קוקטיילים'] },
    { name: 'שימורים וכבושים', icon: '🍓', img: 'images/cat-preserves.jpg', subs: [
      'ריבות ומרמלדות', 'חמוצים וכבושים', 'ליקרים וסירופים'] },
    { name: 'אחר', icon: '✨', img: 'images/cat-other.jpg', subs: ['כללי'] },
  ].map(c => ({ ...c, subs: c.subs.map(s => (typeof s === 'string' ? { name: s } : s)) }));

  const CAT_BY_NAME = new Map(CATEGORIES.map(c => [c.name, c]));
  const MAIN_OF_SUB = new Map(CATEGORIES.flatMap(c => c.subs.map(s => [s.name, c.name])));
  const SUB_IMG = new Map(CATEGORIES.flatMap(c => c.subs.filter(s => s.img).map(s => [s.name, s.img])));
  // Old recipes used a flat dessert list; these names moved.
  const RENAMED_SUB = { 'מאפים': 'מאפים מתוקים' };

  const KOSHER = [
    { name: 'פרווה', icon: '🌿', hint: 'בלי חלב ובלי בשר', cls: 'pareve' },
    { name: 'חלבי', icon: '🥛', hint: 'עם חלב ומוצריו', cls: 'dairy' },
    { name: 'בשרי', icon: '🥩', hint: 'עם בשר או עוף', cls: 'meat' },
  ];
  const kCls = k => (KOSHER.find(x => x.name === k) || KOSHER[0]).cls;
  const METHODS = [
    { name: 'אפייה', icon: '♨️' },
    { name: 'בישול', icon: '🍲' },
    { name: 'טיגון', icon: '🍳' },
    { name: 'צלייה וגריל', icon: '🔥' },
    { name: 'אידוי', icon: '♨' },
    { name: 'ללא בישול', icon: '🧊' },
  ];

  /* ---------- Helpers ---------- */
  const app = document.getElementById('app');
  const timersEl = document.getElementById('timers');
  const toastEl = document.getElementById('toast');

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
  const lines = s => String(s ?? '').split('\n').map(l => l.trim()).filter(Boolean);
  const totalTime = r => (Number(r.prep) || 0) + (Number(r.cook) || 0);

  function formatMin(m) {
    m = Number(m) || 0;
    if (!m) return 'ללא';
    if (m < 60) return `${m} דק׳`;
    const h = Math.floor(m / 60), rest = m % 60;
    return `${h} שע׳${rest ? ` ${rest} דק׳` : ''}`;
  }
  function fmtSec(total) {
    total = Math.max(0, Math.ceil(total));
    const h = Math.floor(total / 3600), m = Math.floor((total % 3600) / 60), s = total % 60;
    const pad = n => String(n).padStart(2, '0');
    return h ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  }
  function scaleLine(line, factor) {
    if (factor === 1) return line;
    return line.replace(/^(\d+(?:\.\d+)?)/, n => {
      const v = parseFloat(n) * factor;
      return String(Math.round(v * 100) / 100);
    });
  }

  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* ---------- Storage ---------- */
  function loadRecipes() {
    try {
      const list = JSON.parse(localStorage.getItem(STORE_KEY));
      return Array.isArray(list) ? list : [];
    } catch { return []; }
  }
  function saveRecipes(list) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(list));
      cloudSoon();
      return true;
    } catch {
      toast('אין מקום לשמור. כדאי למחוק תמונה גדולה או לגבות את הספר');
      return false;
    }
  }
  const findRecipe = id => loadRecipes().find(r => r.id === id);

  /* ---------- Cloud copy (cloud.js) ---------- */
  const Cloud = window.RecipeCloud;
  let cloudTimer;
  function cloudSoon() {
    if (!Cloud || !Cloud.enabled()) return;
    clearTimeout(cloudTimer);
    cloudTimer = setTimeout(() => Cloud.sync(loadRecipes()), 800);
  }
  // On start: refill anything this device has in the cloud but lost locally, then send changes.
  function cloudStart() {
    if (!Cloud || !Cloud.enabled()) return;
    Cloud.pullMine().then(remote => {
      const local = loadRecipes();
      const have = new Set(local.map(r => r.id));
      const missing = remote.filter(r => r && r.id && !have.has(r.id)).map(normalize);
      if (missing.length) { saveRecipes([...local, ...missing]); render(); }
      return Cloud.sync(loadRecipes());
    }).catch(() => {});
  }

  // The book used to start with three example recipes. They are no longer added,
  // and are removed once from devices that still have them. Matched by title and
  // first ingredient, so a recipe someone wrote herself with the same name stays.
  const OLD_SAMPLES = [
    ['מוס שוקולד', '200 גרם שוקולד מריר פרווה'],
    ['פאנה קוטה וניל', '400 מ"ל שמנת מתוקה'],
    ['עוגיות שוקולד צ׳יפס', '125 גרם מרגרינה פרווה רכה'],
  ];
  const SAMPLES_REMOVED_KEY = 'recipe-book.samples-removed.v1';
  function removeOldSamplesOnce() {
    try {
      if (localStorage.getItem(SAMPLES_REMOVED_KEY)) return;
      const isSample = r => OLD_SAMPLES.some(([t, ing]) => r.title === t && (r.ingredients || [])[0] === ing);
      const list = loadRecipes();
      const kept = list.filter(r => !isSample(r));
      if (kept.length !== list.length) saveRecipes(kept);
      localStorage.setItem(SAMPLES_REMOVED_KEY, '1');
    } catch { /* storage blocked */ }
  }

  // One-time move of saved recipes to the main/sub category layout.
  const MIGRATED_KEY = 'recipe-book.categories.v2';
  function migrateIfNeeded() {
    try {
      if (localStorage.getItem(MIGRATED_KEY)) return;
      const list = loadRecipes();
      if (list.length) saveRecipes(list.map(normalize));
      localStorage.setItem(MIGRATED_KEY, '1');
    } catch { /* storage blocked */ }
  }


  function normalize(r) {
    let type = RENAMED_SUB[r.type] || r.type || '';
    let category = CAT_BY_NAME.has(r.category) ? r.category : (MAIN_OF_SUB.get(type) || 'אחר');
    const subs = CAT_BY_NAME.get(category).subs;
    if (!subs.some(s => s.name === type)) type = subs[0].name;
    return {
      id: r.id || uid(),
      title: String(r.title || '').trim(),
      category,
      type,
      kosher: r.kosher || 'פרווה',
      method: r.method || 'אפייה',
      prep: Number(r.prep) || 0,
      cook: Number(r.cook) || 0,
      servings: Number(r.servings) || 1,
      ingredients: Array.isArray(r.ingredients) ? r.ingredients.map(String) : [],
      steps: (Array.isArray(r.steps) ? r.steps : []).map(s =>
        typeof s === 'string'
          ? { text: s, minutes: 0, cue: '' }
          : { text: String(s.text || ''), minutes: Number(s.minutes) || 0, cue: String(s.cue || '') }),
      notes: String(r.notes || ''),
      image: r.image || null,
      createdAt: r.createdAt || Date.now(),
    };
  }

  /* ---------- Views ---------- */
  function card(r) {
    const img = r.image
      ? `<img src="${esc(r.image)}" alt="${esc(r.title)}" loading="lazy">`
      : initialMark(r);
    return `
      <a class="recipe-card" href="#/recipe/${esc(r.id)}">
        <div class="thumb">${img}</div>
        <div class="card-body">
          <h3>${esc(r.title)}</h3>
          <div class="chips">
            <span class="chip k-${kCls(r.kosher)}">${esc(r.kosher)}</span>
            <span class="chip">${esc(r.type)}</span>
          </div>
          <p class="muted small">⏱ ${formatMin(totalTime(r))} · ${esc(r.method)}</p>
        </div>
      </a>`;
  }

  function initialMark(r) {
    const ch = (r.title || '?').trim().charAt(0) || '?';
    return `<div class="ph-initial k-${kCls(r.kosher)}" aria-hidden="true">${esc(ch)}</div>`;
  }

  function viewHome() {
    const recipes = loadRecipes().sort((a, b) => b.createdAt - a.createdAt);
    const count = f => recipes.filter(f).length;
    const total = recipes.length;
    const recent = recipes.slice(0, 6);

    return `
      <section class="hero">
        <div class="hero-copy">
          <div class="title-wrap">
          <p class="eyebrow"><b class="pk">תגידי</b> אביגיל <b class="pk">הצודקת</b> הרזה <b class="pk">והחטובה</b></p>
          <h1>מה <b class="pk">נכין</b> היום?</h1>
          </div>
          <form class="search-line" data-form="search" role="search">
            <input type="search" name="q" placeholder="חפשי מתכון או מרכיב" aria-label="חיפוש">
            <button class="search-go" type="submit" aria-label="חיפוש">←</button>
          </form>
        </div>
      </section>

      <section class="block">
        <header class="sec"><h2>קטגוריות</h2><span class="sec-note">${total} מתכונים</span></header>
        <div class="cat-grid">
          ${CATEGORIES.map(c => {
            const n = count(r => r.category === c.name);
            return `
            <a class="cat-tile" href="#/list?cat=${encodeURIComponent(c.name)}">
              ${c.img
                ? `<img class="cat-tile-img" src="${c.img}" alt="" loading="lazy">`
                : `<span class="cat-tile-img cat-tile-emoji" aria-hidden="true">${c.icon}</span>`}
              <span class="cat-tile-name">${esc(c.name)}</span>
              <span class="cat-tile-subs">${esc(c.subs.slice(0, 3).map(s => s.name).join(' · '))}</span>
              <span class="cat-tile-cnt">${n ? `${n} מתכונים` : 'ריק עדיין'}</span>
            </a>`;
          }).join('')}
        </div>
      </section>

      <section class="block split">
        <div>
          <header class="sec"><h2>כשרות</h2></header>
          <div class="pair">
            ${KOSHER.map(k => `
              <a class="pick k-${k.cls}" href="#/list?kosher=${encodeURIComponent(k.name)}">
                <span class="pick-name">${esc(k.name)}</span>
                <span class="pick-hint">${esc(k.hint)}</span>
                <span class="cnt">${count(r => r.kosher === k.name)} מתכונים</span>
              </a>`).join('')}
          </div>
        </div>
        <div>
          <header class="sec"><h2>שיטת הכנה</h2></header>
          <div class="chips-xl">
            ${METHODS.map(m => `
              <a class="chip-xl" href="#/list?method=${encodeURIComponent(m.name)}">${esc(m.name)} <span>${count(r => r.method === m.name)}</span></a>`).join('')}
          </div>
        </div>
      </section>

      <section class="block">
        <header class="sec">
          <h2>נוספו לאחרונה</h2>
          ${total > 6 ? '<a class="sec-link" href="#/list">לכל המתכונים ←</a>' : ''}
        </header>
        ${recent.length
          ? `<div class="recipes">${recent.map(card).join('')}</div>`
          : `<div class="empty"><p>עוד אין מתכונים.</p><p><a class="btn btn-primary btn-sm" href="#/new">הוסיפי מתכון ראשון</a></p></div>`}
      </section>

      <footer class="footer-tools">
        <span class="muted small">המתכונים נשמרים רק בטלפון הזה. כדאי לגבות מדי פעם (בטלפון: לשמור בקבצים או לשלוח לעצמך בוואטסאפ).</span>
        <div class="actions">
          <button class="btn btn-sm" data-action="export">גיבוי מתכונים</button>
          <a class="btn btn-sm btn-quiet" href="#/admin">ניהול</a>
          <label class="btn btn-sm" style="cursor:pointer">שחזור מגיבוי
            <input type="file" accept="application/json,.json,text/plain" data-action="import" hidden>
          </label>
        </div>
      </footer>`;
  }

  function viewList(params) {
    const type = RENAMED_SUB[params.get('type')] || params.get('type') || '';
    const cat = params.get('cat') || MAIN_OF_SUB.get(type) || '';
    const kosher = params.get('kosher') || '';
    const method = params.get('method') || '';
    const q = (params.get('q') || '').trim();
    const catObj = CAT_BY_NAME.get(cat);

    const all = loadRecipes().map(normalize).sort((a, b) => b.createdAt - a.createdAt);
    let list = all;
    if (cat) list = list.filter(r => r.category === cat);
    if (type) list = list.filter(r => r.type === type);
    if (kosher) list = list.filter(r => r.kosher === kosher);
    if (method) list = list.filter(r => r.method === method);
    if (q) {
      const needle = q.toLowerCase();
      list = list.filter(r => r.title.toLowerCase().includes(needle)
        || r.category.includes(q) || r.type.includes(q)
        || r.ingredients.some(i => i.toLowerCase().includes(needle)));
    }

    const heading = [type || cat, kosher, method].filter(Boolean).join(' · ') || (q ? `תוצאות עבור "${q}"` : 'כל המתכונים');
    const qs = (over) => {
      const p = new URLSearchParams({ cat, type, kosher, method, q, ...over });
      [...p.keys()].forEach(k => { if (!p.get(k)) p.delete(k); });
      return '#/list' + (p.toString() ? '?' + p.toString() : '');
    };
    const inCat = catObj ? all.filter(r => r.category === cat) : [];
    const subBar = catObj ? `
      <div class="subcats" role="list">
        <a role="listitem" class="subcat ${type ? '' : 'on'}" href="${qs({ type: '' })}">הכל <span>${inCat.length}</span></a>
        ${catObj.subs.map(s => `
          <a role="listitem" class="subcat ${type === s.name ? 'on' : ''}" href="${qs({ type: s.name })}">
            <img src="${s.img || catObj.img}" alt="" loading="lazy">${esc(s.name)} <span>${inCat.filter(r => r.type === s.name).length}</span>
          </a>`).join('')}
      </div>` : '';

    return `
      <a class="back" href="${type && cat ? qs({ type: '' }) : '#/'}">→ ${type && cat ? esc(cat) : 'חזרה לדף הבית'}</a>
      <div class="section-head"><h1 style="font-size:clamp(1.6rem,4vw,2.2rem);font-weight:800">${catObj && !type ? `${catObj.icon} ` : ''}${esc(heading)}</h1><span class="muted">${list.length} מתכונים</span></div>
      ${subBar}
      <form class="search" data-form="search" role="search" style="margin-top:0">
        <input type="search" name="q" value="${esc(q)}" placeholder="חיפוש בתוך הרשימה..." aria-label="חיפוש">
        ${cat ? `<input type="hidden" name="cat" value="${esc(cat)}">` : ''}
        ${type ? `<input type="hidden" name="type" value="${esc(type)}">` : ''}
        ${kosher ? `<input type="hidden" name="kosher" value="${esc(kosher)}">` : ''}
        ${method ? `<input type="hidden" name="method" value="${esc(method)}">` : ''}
        <button class="btn btn-primary btn-sm" type="submit">חפש</button>
      </form>
      <div class="filters">
        <a href="${qs({ kosher: '' })}"><span class="chip ${kosher ? '' : 'on'}">כל הכשרויות</span></a>
        ${KOSHER.map(k => `<a href="${qs({ kosher: k.name })}"><span class="chip ${kosher === k.name ? 'on' : ''}">${esc(k.name)}</span></a>`).join('')}
        ${METHODS.map(m => `<a href="${qs({ method: m.name })}"><span class="chip ${method === m.name ? 'on' : ''}">${esc(m.name)}</span></a>`).join('')}
      </div>
      <div style="height:18px"></div>
      ${list.length
        ? `<div class="recipes">${list.map(card).join('')}</div>`
        : `<div class="empty"><div class="big">${catObj ? catObj.icon : '🔎'}</div><p>${catObj ? 'עוד אין כאן מתכונים.' : 'לא נמצאו מתכונים.'}</p>
            ${catObj ? `<p><a class="btn btn-primary btn-sm" href="#/new?${new URLSearchParams({ cat, ...(type ? { type } : {}) })}">+ מתכון ב${esc(type || cat)}</a></p>` : ''}</div>`}`;
  }

  let servingsFor = {};
  function viewRecipe(id, fromAdmin) {
    const r = fromAdmin ? normalize(fromAdmin) : findRecipe(id);
    if (!r) return `<a class="back" href="#/">→ חזרה</a><div class="empty"><p>המתכון לא נמצא.</p></div>`;
    const servings = servingsFor[id] ?? r.servings;
    const factor = servings / (r.servings || 1);
    const hero = r.image
      ? `<img src="${esc(r.image)}" alt="${esc(r.title)}">`
      : initialMark(r);

    return `
      <a class="back" href="${fromAdmin ? '#/admin' : '#/'}">→ ${fromAdmin ? 'חזרה לניהול' : 'חזרה'}</a>
      <div class="recipe-hero">${hero}</div>
      <div class="recipe-title">
        <div class="chips">
          <span class="chip k-${kCls(r.kosher)}">${esc(r.kosher)}</span>
          <a class="chip" href="#/list?cat=${encodeURIComponent(r.category)}">${esc(r.category)}</a>
          <a class="chip" href="#/list?cat=${encodeURIComponent(r.category)}&type=${encodeURIComponent(r.type)}">${esc(r.type)}</a>
          <span class="chip">${esc(r.method)}</span>
        </div>
        <h1>${esc(r.title)}</h1>
        ${fromAdmin ? `<p class="muted small">מתוך ${esc(fromAdmin.__device || 'מכשיר')} · לצפייה בלבד</p>` : `<div class="actions">
          <a class="btn btn-sm btn-edit" href="#/edit/${esc(r.id)}">✎ עריכת מתכון</a>
          <button class="btn btn-sm btn-danger" data-action="delete" data-id="${esc(r.id)}">מחיקה</button>
        </div>`}
      </div>

      <div class="stats">
        <div class="stat"><span>הכנה</span><strong>${formatMin(r.prep)}</strong></div>
        <div class="stat"><span>בישול / אפייה</span><strong>${formatMin(r.cook)}</strong></div>
        <div class="stat"><span>סה״כ</span><strong>${formatMin(totalTime(r))}</strong></div>
        <div class="stat">
          <span>מנות</span>
          <div class="servings">
            <button class="btn btn-icon btn-sm" data-action="servings" data-id="${esc(r.id)}" data-delta="-1" aria-label="פחות מנות">−</button>
            <output>${servings}</output>
            <button class="btn btn-icon btn-sm" data-action="servings" data-id="${esc(r.id)}" data-delta="1" aria-label="יותר מנות">+</button>
          </div>
        </div>
      </div>

      <div class="two-col">
        <section class="panel">
          <h2>רכיבים</h2>
          <ul class="ingredients">
            ${r.ingredients.map((ing, i) => `
              <li><label><input type="checkbox" id="ing-${i}"><span>${esc(scaleLine(ing, factor))}</span></label></li>`).join('')}
          </ul>
        </section>

        <section class="panel">
          <h2>הכנה</h2>
          <ol class="steps">
            ${r.steps.map(s => `
              <li>
                <div>
                  <div class="step-text">${esc(s.text)}</div>
                  ${s.cue ? `<div class="step-cue"><span class="eye" aria-hidden="true">◉</span><span><b>לשים לב:</b> ${esc(s.cue)}</span></div>` : ''}
                  ${s.minutes ? `<button class="btn btn-sm step-timer" data-action="timer" data-min="${s.minutes}" data-label="${esc(r.title)}: ${esc(s.text.slice(0, 30))}">⏱ הפעל טיימר ${formatMin(s.minutes)}</button>` : ''}
                </div>
              </li>`).join('')}
          </ol>
          ${r.notes ? `<div class="notes"><strong>הערות</strong><p>${esc(r.notes)}</p></div>` : ''}
        </section>
      </div>`;
  }

  function subOptions(catObj, selected) {
    return catObj.subs.map(s => `<option ${s.name === selected ? 'selected' : ''}>${esc(s.name)}</option>`).join('');
  }
  let newCat = '', newType = ''; // pre-filled when adding from a category page

  function viewForm(id) {
    const found = id ? findRecipe(id) : null;
    const r = found ? normalize(found) : null;
    const v = r || { title: '', category: newCat || 'קינוחים', type: newType || '', kosher: 'פרווה', method: 'אפייה', prep: '', cook: '', servings: 4, ingredients: [], steps: [], notes: '', image: null };
    const vCat = CAT_BY_NAME.get(v.category) || CATEGORIES[0];

    const preview = v.image
      ? `<img id="photo-preview" src="${esc(v.image)}" alt="">`
      : `<div class="ph-empty" id="photo-preview">אין תמונה</div>`;

    return `
      <a class="back" href="${r ? '#/recipe/' + esc(r.id) : '#/'}">→ חזרה</a>
      <h1 style="font-size:clamp(1.6rem,4vw,2.2rem);font-weight:800;margin-top:6px">${r ? 'עריכת מתכון' : 'מתכון חדש'}</h1>
      <form class="form" data-form="recipe" data-id="${esc(id || '')}">
        <section class="panel">
          <label class="field"><span>שם המתכון</span><input type="text" name="title" required value="${esc(v.title)}" placeholder="למשל: עוגת שוקולד פרווה"></label>

          <div class="row">
            <label class="field"><span>קטגוריה</span>
              <select name="category">${CATEGORIES.map(c => `<option value="${esc(c.name)}" ${c.name === vCat.name ? 'selected' : ''}>${c.icon} ${esc(c.name)}</option>`).join('')}</select>
            </label>
            <label class="field"><span>תת־קטגוריה</span>
              <select name="type">${subOptions(vCat, v.type)}</select>
            </label>
          </div>

          <label class="field"><span>שיטת הכנה</span>
            <select name="method">${METHODS.map(m => `<option ${m.name === v.method ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select>
          </label>

          <div class="field"><span>כשרות</span>
            <div class="radios">
              ${KOSHER.map(k => `<label><input type="radio" name="kosher" value="${esc(k.name)}" ${k.name === v.kosher ? 'checked' : ''}><span>${esc(k.icon)} ${esc(k.name)}</span></label>`).join('')}
            </div>
          </div>

          <div class="row">
            <label class="field"><span>זמן הכנה (דקות)</span><input type="number" name="prep" min="0" value="${esc(v.prep)}"></label>
            <label class="field"><span>זמן בישול / אפייה (דקות)</span><input type="number" name="cook" min="0" value="${esc(v.cook)}"></label>
            <label class="field"><span>מנות</span><input type="number" name="servings" min="1" value="${esc(v.servings)}"></label>
          </div>

          <div class="field"><span>תמונה (לא חובה)</span>
            <div class="photo">
              ${preview}
              <div>
                <input type="file" name="image" accept="image/*">
                <small class="muted">התמונה תוקטן אוטומטית.</small>
              </div>
            </div>
          </div>
        </section>

        <section class="panel">
          <div class="field"><span>רכיבים</span>
            <div class="rows" data-rows="ing">${rowsIngredients()}</div>
            <button type="button" class="add-row" data-action="row-add" data-list="ing">+ הוספת רכיב</button>
          </div>
          <div class="field"><span>שלבי הכנה</span>
            <div class="rows" data-rows="steps">${rowsSteps()}</div>
            <button type="button" class="add-row" data-action="row-add" data-list="steps">+ הוספת שלב</button>
            <small class="muted">בכל שלב אפשר להוסיף זמן (דקות) לטיימר, וסימן לעין: מה לחפש כשהשלב מוכן.</small>
          </div>
          <label class="field"><span>הערות (לא חובה)</span>
            <textarea name="notes" style="min-height:90px">${esc(v.notes)}</textarea>
          </label>
        </section>

        <div class="form-actions">
          <a class="btn" href="${r ? '#/recipe/' + esc(r.id) : '#/'}">ביטול</a>
          <button class="btn btn-primary" type="submit">שמירה</button>
        </div>
      </form>`;
  }

  /* ---------- Row editors (ingredients / steps) ---------- */
  let draft = { ingredients: [], steps: [] };

  function initDraft(v) {
    draft = {
      ingredients: v.ingredients.length ? [...v.ingredients] : [''],
      steps: v.steps.length
        ? v.steps.map(s => ({ text: s.text, minutes: s.minutes ? String(s.minutes) : '', cue: s.cue || '' }))
        : [{ text: '', minutes: '', cue: '' }],
    };
  }
  function rowsIngredients() {
    return draft.ingredients.map((val, i) => `
      <div class="row-item" data-i="${i}">
        <span class="grip" aria-hidden="true">${i + 1}</span>
        <input type="text" data-field="ing" data-i="${i}" value="${esc(val)}" placeholder="למשל: 200 גרם שוקולד" autocomplete="off">
        <button type="button" class="row-btn" data-action="row-up" data-list="ing" data-i="${i}" aria-label="העלאה">↑</button>
        <button type="button" class="row-btn" data-action="row-down" data-list="ing" data-i="${i}" aria-label="הורדה">↓</button>
        <button type="button" class="row-btn del" data-action="row-del" data-list="ing" data-i="${i}" aria-label="מחיקה">×</button>
      </div>`).join('');
  }
  function rowsSteps() {
    return draft.steps.map((s, i) => `
      <div class="row-item step" data-i="${i}">
        <span class="grip" aria-hidden="true">${i + 1}</span>
        <div class="step-fields">
          <input type="text" data-field="text" data-i="${i}" value="${esc(s.text)}" placeholder="מה עושים בשלב הזה" autocomplete="off">
          <div class="step-extra">
            <label class="mini"><span>⏱ דקות</span><input type="number" min="0" data-field="minutes" data-i="${i}" value="${esc(s.minutes)}" placeholder="0"></label>
            <label class="mini wide"><span>◉ לשים לב</span><input type="text" data-field="cue" data-i="${i}" value="${esc(s.cue)}" placeholder="למשל: עד שהקצוות זהובים" autocomplete="off"></label>
          </div>
        </div>
        <div class="row-tools">
          <button type="button" class="row-btn" data-action="row-up" data-list="steps" data-i="${i}" aria-label="העלאה">↑</button>
          <button type="button" class="row-btn" data-action="row-down" data-list="steps" data-i="${i}" aria-label="הורדה">↓</button>
          <button type="button" class="row-btn del" data-action="row-del" data-list="steps" data-i="${i}" aria-label="מחיקה">×</button>
        </div>
      </div>`).join('');
  }
  function refreshRows(list, focusLast) {
    const box = document.querySelector(`[data-rows="${list === 'ing' ? 'ing' : 'steps'}"]`);
    if (!box) return;
    box.innerHTML = list === 'ing' ? rowsIngredients() : rowsSteps();
    if (focusLast) {
      const inputs = box.querySelectorAll(list === 'ing' ? 'input' : 'input[data-field="text"]');
      if (inputs.length) inputs[inputs.length - 1].focus();
    }
  }
  function moveItem(arr, i, dir) {
    const j = i + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  /* ---------- Admin: every device's recipes ---------- */
  let adminState = { status: 'idle', user: null, items: [], error: '' };
  function viewAdmin() {
    const back = `<a class="back" href="#/">→ חזרה לדף הבית</a>`;
    if (!Cloud || !Cloud.enabled()) return `${back}<h1>ניהול</h1><div class="empty"><p>הגיבוי בענן עוד לא מחובר.</p></div>`;
    const st = adminState;
    if (st.status === 'idle') { adminLoad(); return `${back}<h1>ניהול</h1><p class="muted">טוען…</p>`; }
    if (st.status === 'loading') return `${back}<h1>ניהול</h1><p class="muted">טוען…</p>`;
    if (!st.user) return `${back}<h1>ניהול</h1>
      <p class="muted">כניסה למנהל בלבד. אחרי הכניסה יופיעו כאן כל המתכונים מכל המכשירים.</p>
      ${st.error ? `<p class="muted small">${esc(st.error)}</p>` : ''}
      <p><button class="btn btn-primary" data-action="admin-in">כניסה עם גוגל</button></p>`;
    if (st.status === 'denied') return `${back}<h1>ניהול</h1>
      <p class="muted">מחובר כ-${esc(st.user.email)}, אבל לחשבון הזה אין הרשאת מנהל.</p>
      <p><button class="btn" data-action="admin-out">יציאה</button></p>`;

    const groups = new Map();
    st.items.forEach(x => { if (!groups.has(x.owner)) groups.set(x.owner, []); groups.get(x.owner).push(x); });
    const sections = [...groups.values()]
      .map(list => list.sort((a, b) => b.updatedAt - a.updatedAt))
      .sort((a, b) => b[0].updatedAt - a[0].updatedAt)
      .map((list, i) => {
        const live = list.filter(x => !x.deleted);
        const gone = list.filter(x => x.deleted);
        const when = t => t ? new Date(t).toLocaleDateString('he-IL') : '';
        const row = x => `<a class="admin-row ${x.deleted ? 'gone' : ''}" href="#/admin/r/${encodeURIComponent(x.key)}">
            <strong>${esc(x.recipe.title || 'ללא שם')}</strong>
            <span class="muted small">${esc(x.recipe.category || '')}${x.recipe.type ? ' · ' + esc(x.recipe.type) : ''} · ${when(x.updatedAt)}${x.deleted ? ' · נמחק' : ''}</span>
          </a>`;
        return `<section class="panel admin-group">
          <h2>${esc(list[0].device || 'מכשיר')} ${groups.size > 1 ? i + 1 : ''} <span class="muted small">· ${live.length} מתכונים</span></h2>
          ${live.map(row).join('') || '<p class="muted small">אין מתכונים.</p>'}
          ${gone.length ? `<details><summary class="muted small">נמחקו (${gone.length})</summary>${gone.map(row).join('')}</details>` : ''}
          <p><button class="btn btn-sm" data-action="admin-backup" data-owner="${esc(list[0].owner)}">הורדת גיבוי של המכשיר הזה</button></p>
        </section>`;
      }).join('');
    return `${back}<h1>ניהול</h1>
      <p class="muted small">מחובר כ-${esc(st.user.email)} · <button class="linkish" data-action="admin-refresh">רענון</button> · <button class="linkish" data-action="admin-out">יציאה</button></p>
      ${sections || '<div class="empty"><p>עוד אין מתכונים בענן.</p></div>'}`;
  }
  function adminLoad() {
    adminState = { ...adminState, status: 'loading' };
    Cloud.adminUser().then(user => {
      if (!user) { adminState = { status: 'ready', user: null, items: [], error: '' }; return; }
      return Cloud.listAll().then(items => { adminState = { status: 'ready', user, items, error: '' }; })
        .catch(() => { adminState = { status: 'denied', user, items: [], error: '' }; });
    }).catch(() => { adminState = { status: 'ready', user: null, items: [], error: 'אין חיבור לאינטרנט.' }; })
      .then(() => { if (location.hash.startsWith('#/admin')) render(); });
  }
  function adminRecipe(key) {
    const x = adminState.items.find(i => i.key === key);
    if (!x) { if (adminState.status === 'idle') adminLoad(); return `<a class="back" href="#/admin">→ חזרה לניהול</a><p class="muted">טוען…</p>`; }
    return viewRecipe(x.recipe.id, { ...x.recipe, __device: x.device });
  }

  /* ---------- Router ---------- */
  function render() {
    const [path, qs = ''] = location.hash.slice(1).split('?');
    const params = new URLSearchParams(qs);
    const parts = path.split('/').filter(Boolean);
    pendingImage = undefined;

    let html;
    if (parts[0] === 'recipe' && parts[1]) html = viewRecipe(parts[1]);
    else if (parts[0] === 'new') {
      newCat = CAT_BY_NAME.has(params.get('cat')) ? params.get('cat') : '';
      newType = params.get('type') || '';
      initDraft({ ingredients: [], steps: [] });
      html = viewForm(null);
    }
    else if (parts[0] === 'edit' && parts[1]) { const er = findRecipe(parts[1]); if (er) initDraft(er); html = viewForm(parts[1]); }
    else if (parts[0] === 'list') html = viewList(params);
    else if (parts[0] === 'admin' && parts[1] === 'r' && parts[2]) html = adminRecipe(decodeURIComponent(parts[2]));
    else if (parts[0] === 'admin') html = viewAdmin();
    else html = viewHome();

    app.innerHTML = html;
    window.scrollTo(0, 0);
    const titleEl = app.querySelector('h1');
    document.title = titleEl ? `${titleEl.textContent} · המטבח של אביגיל` : 'המטבח של אביגיל';
  }

  /* ---------- Image compression ---------- */
  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const max = 900;
        const sc = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * sc);
        c.height = Math.round(img.height * sc);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        resolve(c.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('bad image')); };
      img.src = url;
    });
  }
  let pendingImage; // undefined = unchanged, string = new photo

  /* ---------- Backup ---------- */
  function exportBackup() {
    const data = { app: 'recipe-book', version: 1, exportedAt: new Date().toISOString(), recipes: loadRecipes() };
    const name = `recipes-backup-${new Date().toISOString().slice(0, 10)}.json`;
    shareOrDownload(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), name);
  }
  function shareOrDownload(blob, name) {
    // Phones (esp. iPhone home-screen app): open the share sheet → "Save to Files", WhatsApp, mail.
    const file = typeof File === 'function' ? new File([blob], name, { type: 'application/json' }) : null;
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: 'גיבוי מתכונים' })
        .then(() => toast('הגיבוי נשמר'))
        .catch(err => { if (err && err.name !== 'AbortError') downloadBlob(blob, name); });
      return;
    }
    downloadBlob(blob, name);
  }
  function downloadBlob(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  function importBackup(file) {
    file.text().then(text => {
      const data = JSON.parse(text);
      const incoming = Array.isArray(data) ? data : data.recipes;
      if (!Array.isArray(incoming)) throw new Error('bad');
      const byId = new Map(loadRecipes().map(r => [r.id, r]));
      let added = 0;
      incoming.map(normalize).filter(r => r.title).forEach(r => { if (!byId.has(r.id)) added++; byId.set(r.id, r); });
      if (saveRecipes([...byId.values()])) { toast(`שוחזרו ${added} מתכונים חדשים`); render(); }
    }).catch(() => toast('הקובץ לא נראה כמו גיבוי של הספר'));
  }

  /* ---------- Timers ---------- */
  let timers = [];
  let timerSeq = 0;
  let dockOpen = false;
  let audioCtx = null;

  function ensureAudio() {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch { audioCtx = null; }
    if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {});
  }
  function beep() {
    if (!audioCtx) return;
    for (let i = 0; i < 3; i++) {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.frequency.value = 880; g.gain.value = 0.2;
      o.connect(g); g.connect(audioCtx.destination);
      const t = audioCtx.currentTime + i * 0.4;
      o.start(t); o.stop(t + 0.25);
    }
  }

  function startTimer(label, minutes) {
    ensureAudio();
    const secs = Math.max(1, Math.round(minutes * 60));
    timers.push({ id: ++timerSeq, label, remaining: secs, endAt: Date.now() + secs * 1000, running: true, done: false });
    dockOpen = true;
    renderDock();
  }
  function toggleTimer(id) {
    const t = timers.find(x => x.id === id);
    if (!t || t.done) return;
    if (t.running) {
      t.remaining = Math.max(0, (t.endAt - Date.now()) / 1000);
      t.running = false;
    } else {
      t.endAt = Date.now() + t.remaining * 1000;
      t.running = true;
    }
    renderDock();
  }
  function removeTimer(id) {
    timers = timers.filter(x => x.id !== id);
    renderDock();
  }
  function tickTimers() {
    let finished = false;
    for (const t of timers) {
      if (!t.running) continue;
      const left = (t.endAt - Date.now()) / 1000;
      if (left <= 0) {
        t.running = false; t.done = true; t.remaining = 0; finished = true;
        beep();
        if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
        if ('Notification' in window && Notification.permission === 'granted') {
          try { new Notification('הטיימר נגמר', { body: t.label }); } catch { /* ignore */ }
        }
        toast(`⏰ נגמר: ${t.label}`);
      } else {
        t.remaining = left;
      }
    }
    if (finished) { dockOpen = true; renderDock(); return; }
    // update numbers in place so the custom form keeps focus
    timers.forEach(t => {
      const el = timersEl.querySelector(`[data-tid="${t.id}"] .time`);
      if (el) el.textContent = fmtSec(t.remaining);
    });
  }

  function renderDock() {
    const show = timers.length > 0 || dockOpen;
    timersEl.className = `dock ${show ? 'show' : ''} ${dockOpen ? 'open' : ''}`;
    timersEl.innerHTML = `
      <div class="tray" role="region" aria-label="טיימרים">
        ${timers.map(t => `
          <div class="tchip ${t.done ? 'done' : ''} ${t.running ? '' : 'paused'}" data-tid="${t.id}">
            <span class="tlabel">${esc(t.label)}</span>
            <span class="time">${t.done ? '00:00' : fmtSec(t.remaining)}</span>
            ${t.done
              ? `<button class="tbtn" data-action="timer-remove" data-tid="${t.id}" aria-label="סגירה">✓</button>`
              : `<button class="tbtn" data-action="timer-toggle" data-tid="${t.id}" aria-label="${t.running ? 'השהיה' : 'המשך'}">${t.running ? '❚❚' : '▶'}</button>
                 <button class="tbtn muted" data-action="timer-remove" data-tid="${t.id}" aria-label="ביטול">×</button>`}
          </div>`).join('')}
        ${dockOpen
          ? `<form class="tform" data-form="timer">
               <input type="text" name="label" placeholder="שם, למשל: תנור" aria-label="שם הטיימר" autocomplete="off">
               <input type="number" name="min" min="1" max="600" placeholder="דק׳" aria-label="דקות" required>
               <button class="tbtn go" type="submit" aria-label="הפעלה">▶</button>
             </form>`
          : ''}
        <button class="tadd" data-action="dock-toggle" aria-expanded="${dockOpen}" aria-label="טיימר חדש">${dockOpen ? '×' : '+'}</button>
      </div>`;
  }

  /* ---------- Events ---------- */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    if (action === 'timer') { startTimer(el.dataset.label, Number(el.dataset.min)); toast('הטיימר פועל'); }
    else if (action === 'timer-toggle') toggleTimer(Number(el.dataset.tid));
    else if (action === 'timer-remove') removeTimer(Number(el.dataset.tid));
    else if (action === 'dock-toggle') { dockOpen = !dockOpen; renderDock(); }
    else if (action === 'servings') {
      const id = el.dataset.id;
      const r = findRecipe(id);
      if (!r) return;
      const cur = servingsFor[id] ?? r.servings;
      servingsFor[id] = Math.max(1, cur + Number(el.dataset.delta));
      render();
    }
    else if (action === 'admin-in') {
      Cloud.adminSignIn().then(() => { adminState.status = 'idle'; render(); })
        .catch(e => { adminState = { ...adminState, status: 'ready', error: e && e.code === 'auth/popup-closed-by-user' ? '' : 'הכניסה לא הצליחה. נסה שוב.' }; render(); });
    }
    else if (action === 'admin-out') { Cloud.adminSignOut().then(() => { adminState = { status: 'idle', user: null, items: [], error: '' }; render(); cloudSoon(); }); }
    else if (action === 'admin-refresh') { adminState.status = 'idle'; render(); }
    else if (action === 'admin-backup') {
      const recipes = adminState.items.filter(x => x.owner === el.dataset.owner && !x.deleted).map(x => x.recipe);
      const data = { app: 'recipe-book', version: 1, exportedAt: new Date().toISOString(), recipes };
      shareOrDownload(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), `recipes-backup-${new Date().toISOString().slice(0, 10)}.json`);
    }
    else if (action === 'delete') {
      const id = el.dataset.id;
      const r = findRecipe(id);
      if (r && confirm(`למחוק את "${r.title}"? אי אפשר לשחזר.`)) {
        saveRecipes(loadRecipes().filter(x => x.id !== id));
        location.hash = '#/';
      }
    }
    else if (action === 'export') exportBackup();
    else if (action === 'row-add') {
      if (el.dataset.list === 'ing') { draft.ingredients.push(''); refreshRows('ing', true); }
      else { draft.steps.push({ text: '', minutes: '', cue: '' }); refreshRows('steps', true); }
    }
    else if (action === 'row-del' || action === 'row-up' || action === 'row-down') {
      const list = el.dataset.list === 'ing' ? draft.ingredients : draft.steps;
      const i = Number(el.dataset.i);
      if (action === 'row-del') {
        if (list.length > 1) list.splice(i, 1);
        else if (el.dataset.list === 'ing') list[0] = ''; else list[0] = { text: '', minutes: '', cue: '' };
      } else moveItem(list, i, action === 'row-up' ? -1 : 1);
      refreshRows(el.dataset.list, false);
    }
  });

  document.addEventListener('input', e => {
    const t = e.target;
    if (!t.dataset.field) return;
    const i = Number(t.dataset.i);
    if (t.dataset.field === 'ing') draft.ingredients[i] = t.value;
    else if (draft.steps[i]) draft.steps[i][t.dataset.field] = t.value;
  });

  document.addEventListener('change', e => {
    const t = e.target;
    if (t.matches('select[name="category"]')) {
      const sub = t.form && t.form.querySelector('select[name="type"]');
      const c = CAT_BY_NAME.get(t.value);
      if (sub && c) sub.innerHTML = subOptions(c, '');
    }
    else if (t.matches('input[data-action="import"]') && t.files[0]) importBackup(t.files[0]);
    else if (t.matches('input[name="image"]') && t.files[0]) {
      compressImage(t.files[0]).then(data => {
        pendingImage = data;
        const prev = document.getElementById('photo-preview');
        if (prev) {
          const img = document.createElement('img');
          img.id = 'photo-preview'; img.src = data; img.alt = '';
          prev.replaceWith(img);
        }
      }).catch(() => toast('לא הצלחתי לקרוא את התמונה'));
    }
  });

  document.addEventListener('submit', e => {
    const form = e.target;
    const kind = form.dataset.form;
    if (!kind) return;
    e.preventDefault();

    if (kind === 'search') {
      const fd = new FormData(form);
      const p = new URLSearchParams();
      ['cat', 'type', 'kosher', 'method'].forEach(k => { if (fd.get(k)) p.set(k, fd.get(k)); });
      const q = String(fd.get('q') || '').trim();
      if (q) p.set('q', q);
      location.hash = '#/list' + (p.toString() ? '?' + p.toString() : '');
      return;
    }

    if (kind === 'timer') {
      const fd = new FormData(form);
      const min = Number(fd.get('min'));
      if (!(min > 0)) return toast('כמה דקות?');
      startTimer(String(fd.get('label') || '').trim() || 'טיימר', min);
      form.reset();
      return;
    }

    if (kind === 'recipe') {
      const fd = new FormData(form);
      const title = String(fd.get('title') || '').trim();
      if (!title) return toast('צריך לכתוב שם למתכון');
      const ingredients = draft.ingredients.map(x => x.trim()).filter(Boolean);
      if (!ingredients.length) return toast('צריך להוסיף לפחות רכיב אחד');
      const steps = draft.steps
        .map(s => ({ text: s.text.trim(), minutes: Number(s.minutes) || 0, cue: s.cue.trim() }))
        .filter(s => s.text);
      if (!steps.length) return toast('צריך להוסיף לפחות שלב אחד');

      const editId = form.dataset.id || null;
      const old = editId ? findRecipe(editId) : null;
      const recipe = normalize({
        id: editId || uid(),
        title,
        category: fd.get('category'),
        type: fd.get('type'),
        kosher: fd.get('kosher'),
        method: fd.get('method'),
        prep: fd.get('prep'),
        cook: fd.get('cook'),
        servings: fd.get('servings'),
        ingredients,
        steps,
        notes: fd.get('notes'),
        image: pendingImage !== undefined ? pendingImage : (old ? old.image : null),
        createdAt: old ? old.createdAt : Date.now(),
      });

      const list = loadRecipes();
      const next = editId ? list.map(r => (r.id === editId ? recipe : r)) : [recipe, ...list];
      if (saveRecipes(next)) {
        if (editId) delete servingsFor[editId];
        toast('המתכון נשמר');
        location.hash = '#/recipe/' + recipe.id;
      }
    }
  });

  window.addEventListener('hashchange', render);
  window.addEventListener('storage', e => { if (e.key === STORE_KEY) render(); });
  setInterval(tickTimers, 250);

  removeOldSamplesOnce();
  migrateIfNeeded();
  renderDock();
  render();
  cloudStart();
})();
