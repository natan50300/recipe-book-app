/* Cloud copy of the recipes (Firebase).
 * Every device signs in anonymously in the background and keeps a copy of its
 * recipes in Firestore (collection "recipes", doc id "<uid>_<recipeId>").
 * localStorage stays the main store, so the app works offline as before.
 * The admin (checked by the Firestore rules, not here) signs in with Google and
 * can read every device's recipes. Deleted recipes are only marked deleted,
 * so they can still be recovered.
 * Without a config in firebase-config.js everything here is a quiet no-op. */
(() => {
  const CONFIG = window.FIREBASE_CONFIG;
  const SDK = 'https://www.gstatic.com/firebasejs/10.14.1/';
  const SYNC_KEY = 'recipe-book.synced.v1'; // recipeId -> hash of the last copy sent
  let ready = null;
  let fb = null; // { auth, db, ...sdk functions }

  const enabled = () => !!(CONFIG && CONFIG.apiKey);
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36) + ':' + s.length; };
  const readSynced = () => { try { return JSON.parse(localStorage.getItem(SYNC_KEY)) || {}; } catch { return {}; } };
  const writeSynced = m => { try { localStorage.setItem(SYNC_KEY, JSON.stringify(m)); } catch { /* full */ } };
  const device = () => {
    const ua = navigator.userAgent;
    if (/iPhone/.test(ua)) return 'אייפון';
    if (/iPad/.test(ua)) return 'אייפד';
    if (/Android/.test(ua)) return 'אנדרואיד';
    if (/Windows/.test(ua)) return 'מחשב Windows';
    if (/Mac/.test(ua)) return 'מק';
    return 'מכשיר';
  };

  function init() {
    if (!enabled()) return Promise.reject(new Error('cloud-off'));
    if (ready) return ready;
    ready = (async () => {
      const [app, auth, store] = await Promise.all([
        import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-firestore.js'),
      ]);
      const a = app.initializeApp(CONFIG);
      fb = { ...auth, ...store, auth: auth.getAuth(a), db: store.getFirestore(a) };
      await new Promise(res => { const off = fb.onAuthStateChanged(fb.auth, () => { off(); res(); }); });
      if (!fb.auth.currentUser) await fb.signInAnonymously(fb.auth);
      return fb;
    })();
    ready.catch(() => { ready = null; });
    return ready;
  }
  const uid = () => fb.auth.currentUser.uid;
  const docRef = id => fb.doc(fb.db, 'recipes', `${uid()}_${id}`);

  // Send recipes that changed since the last send; mark removed ones deleted.
  let syncing = Promise.resolve();
  function sync(list) {
    if (!enabled()) return Promise.resolve();
    syncing = syncing.then(() => syncNow(list)).catch(() => {});
    return syncing;
  }
  async function syncNow(list) {
    await init();
    const synced = readSynced();
    const seen = new Set();
    for (const r of list) {
      if (!r || !r.id) continue;
      seen.add(r.id);
      const data = JSON.stringify(r);
      const h = hash(data);
      if (synced[r.id] === h) continue;
      await fb.setDoc(docRef(r.id), {
        owner: uid(), id: r.id, title: r.title || '', data, deleted: false,
        device: device(), updatedAt: fb.serverTimestamp(),
      });
      synced[r.id] = h;
      writeSynced(synced);
    }
    for (const id of Object.keys(synced)) {
      if (seen.has(id)) continue;
      await fb.setDoc(docRef(id), { owner: uid(), id, deleted: true, updatedAt: fb.serverTimestamp() }, { merge: true });
      delete synced[id];
      writeSynced(synced);
    }
  }

  // This device's own cloud copies (to refill a device that lost its local copy).
  async function pullMine() {
    await init();
    const snap = await fb.getDocs(fb.query(fb.collection(fb.db, 'recipes'), fb.where('owner', '==', uid())));
    return snap.docs.map(d => d.data()).filter(d => !d.deleted && d.data).map(d => JSON.parse(d.data));
  }

  // ---- Admin ----
  async function adminUser() {
    await init();
    const u = fb.auth.currentUser;
    return u && !u.isAnonymous ? { name: u.displayName || '', email: u.email || '' } : null;
  }
  async function adminSignIn() {
    await init();
    const provider = new fb.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const u = fb.auth.currentUser;
    if (u && u.isAnonymous) {
      try { await fb.linkWithPopup(u, provider); return adminUser(); }
      catch (e) { if (e.code !== 'auth/credential-already-in-use' && e.code !== 'auth/email-already-in-use') throw e; }
    }
    await fb.signInWithPopup(fb.auth, provider);
    writeSynced({}); // new uid: resend this device's recipes under it
    return adminUser();
  }
  async function adminSignOut() {
    await init();
    await fb.signOut(fb.auth);
    ready = null; fb = null;
    writeSynced({});
  }
  // Every recipe from every device. Fails with permission-denied for non-admins.
  async function listAll() {
    await init();
    const snap = await fb.getDocs(fb.collection(fb.db, 'recipes'));
    return snap.docs.map(d => {
      const x = d.data();
      let recipe = null;
      try { recipe = x.data ? JSON.parse(x.data) : null; } catch { /* broken */ }
      return {
        key: d.id, owner: x.owner, device: x.device || '', deleted: !!x.deleted,
        updatedAt: x.updatedAt && x.updatedAt.toMillis ? x.updatedAt.toMillis() : 0, recipe,
      };
    }).filter(x => x.recipe);
  }

  window.RecipeCloud = { enabled, init, sync, pullMine, adminUser, adminSignIn, adminSignOut, listAll };
})();
