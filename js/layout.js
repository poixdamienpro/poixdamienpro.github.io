// ═══════════════════════════════
// LAYOUT — injecte le nav et les modals partagés dans chaque page.
// rootPrefix vaut '' sur index.html (racine) et '../' depuis /pages/*.html —
// chaque page définit window.ROOT_PREFIX avant de charger ce script.
// ═══════════════════════════════
const ROOT_PREFIX = window.ROOT_PREFIX || '';

async function loadLayout() {
  const [navHtml, modalsHtml, footerHtml] = await Promise.all([
    fetch(ROOT_PREFIX + 'partials/nav.html').then(r => r.text()),
    fetch(ROOT_PREFIX + 'partials/modals.html').then(r => r.text()),
    fetch(ROOT_PREFIX + 'partials/footer.html').then(r => r.text()),
  ]);
  document.getElementById('nav-slot').innerHTML = navHtml.replace(/\{\{root\}\}/g, ROOT_PREFIX);
  applySiteMode();
  const modalsSlot = document.getElementById('modals-slot');
  if (modalsSlot) modalsSlot.innerHTML = modalsHtml.replace(/\{\{root\}\}/g, ROOT_PREFIX);
  const footerSlot = document.getElementById('footer-slot');
  if (footerSlot) {
    footerSlot.innerHTML = footerHtml.replace(/\{\{root\}\}/g, ROOT_PREFIX);
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    const ckEl = document.getElementById('footer-cookies');
    if (ckEl && typeof window.biCookieSettings === 'function') ckEl.hidden = false;
  }
  markActiveNavLink();
  initMobileNav();
  if (typeof applyLang === 'function') applyLang();
  document.querySelectorAll('.overlay').forEach(o => {
    o.addEventListener('click', e => { if (e.target === o) o.classList.remove('open'); });
  });
  logPageView();
  await loadBuyerScript();
}

// Site vitrine pour les visiteurs, site complet pour les comptes inscrits (acheteur, fournisseur, admin). Le test porte sur
// la présence d'un jeton, comme js/buyer.js isMember() : synchrone, pour que le menu soit juste dès le premier affichage.
// Les éléments .guest-only ne sont visibles que des visiteurs, les .member-only que des membres (voir css/styles.css).
function hasMemberSession() {
  try { return !!(localStorage.getItem('buyer_access_token') || sessionStorage.getItem('sup_access_token') || sessionStorage.getItem('admin_access_token')); } catch (e) { return false; }
}
function applySiteMode() {
  document.documentElement.dataset.siteMode = hasMemberSession() ? 'member' : 'guest';
  applyNavAccountVisibility();
}
// Le bouton de compte (à droite du menu) est toujours visible, sauf sur la page de présentation d'Eng-inner et sur la page
// de connexion / création de compte pour un visiteur : le bouton y serait inutile ou redondant.
function applyNavAccountVisibility() {
  const nav = document.querySelector('nav.main');
  if (!nav) return;
  const page = window.CURRENT_PAGE || '';
  nav.classList.toggle('nav-no-account', page === 'eng-inner' || (page === 'compte-acheteur' && !hasMemberSession()));
}

// Charge js/buyer.js dynamiquement (une seule fois, même si loadLayout()
// est rappelé) plutôt que d'ajouter une balise <script> sur chacune des
// dizaines de pages du site — voir js/buyer.js pour la logique de
// session. Le lien #buyer-account-link (partials/nav.html) a besoin que
// initBuyerSession() ait tourné pour afficher le bon état.
function loadBuyerScript() {
  return new Promise(resolve => {
    if (typeof initBuyerSession === 'function') { initBuyerSession().then(resolve).catch(resolve); return; }
    const s = document.createElement('script');
    s.src = ROOT_PREFIX + 'js/buyer.js';
    s.onload = () => { if (typeof initBuyerSession === 'function') initBuyerSession().then(resolve).catch(resolve); else resolve(); };
    s.onerror = () => resolve();
    document.head.appendChild(s);
  });
}

// Robots d'indexation et outils automatisés (Applebot, Googlebot...) : ils
// exécutent le JS du site, donc déclenchaient les logs de vue comme de vrais
// visiteurs et gonflaient les compteurs de l'admin. Utilisé aussi par
// js/pages/admin.js pour écarter les anciennes lignes déjà enregistrées.
function isBotUserAgent(ua) {
  return /bot|crawl|spider|slurp|headless|lighthouse|facebookexternalhit|python-requests|curl\/|wget/i.test(ua || '');
}
function shouldSkipTracking() {
  return navigator.webdriver === true || isBotUserAgent(navigator.userAgent);
}

// Log anonyme d'une vue de page (compté côté admin) — fire-and-forget,
// pas de cookie, pas d'IP stockée. Voir backend/supabase_add_page_views.sql.
// Ni les robots ni la page d'admin elle-même ne sont comptés.
function logPageView() {
  if (shouldSkipTracking() || /\/admin\.html$/.test(window.location.pathname)) return;
  fetch(`${SUPABASE_URL}/rest/v1/site_page_views`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON,
      'Authorization': 'Bearer ' + SUPABASE_ANON,
      'Content-Type': 'application/json',
      'Prefer': 'return=minimal',
    },
    body: JSON.stringify([{
      page: window.location.pathname,
      referrer: document.referrer || null,
      user_agent: navigator.userAgent,
    }]),
  }).catch(() => {});
}

// Log anonyme d'une vue "entité" (produit ou entreprise) -- table séparée
// de site_page_views (voir backend/supabase_add_entity_views_2026_09.sql) :
// site_page_views compte les chargements de page (toutes pages
// confondues), entity_views compte les consultations de fiche dédiée
// (produit/entreprise), avec la catégorie/le domaine associés -- les
// mélanger aurait faussé le total "Vues de page" existant. Appelée
// depuis js/pages/produit.js et js/pages/entreprise.js une fois la fiche
// chargée, PAS depuis loadLayout() (l'id n'est pas encore connu à ce
// moment-là contrairement à logPageView()).
function logEntityView({ type, productId, productName, category, companyId, companyName, industry }) {
  if (shouldSkipTracking()) return;
  fetch(`${SUPABASE_URL}/rest/v1/entity_views`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON,
      'Authorization': 'Bearer ' + SUPABASE_ANON,
      'Content-Type': 'application/json',
      'Prefer': 'return=minimal',
    },
    body: JSON.stringify([{
      entity_type: type,
      product_id: productId || null,
      product_name: productName || null,
      category: category || null,
      company_id: companyId || null,
      company_name: companyName || null,
      industry: industry || null,
    }]),
  }).catch(() => {});
}

// Menu hamburger mobile — le nav bar déborde à droite sous ~900px avec
// 8 liens + bouton + switch de langue, donc on le replie derrière un
// bouton et on l'étend en colonne au clic.
function initMobileNav() {
  const nav = document.querySelector('nav.main');
  const toggle = document.getElementById('navToggle');
  if (!nav || !toggle) return;
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Boutons de catégorie (Annuaire / Ressources / Entreprise) : au clic,
  // on ouvre/ferme leur sous-menu sans fermer tout le nav mobile — seul un
  // vrai lien terminal (.nav-drop-link) ou un lien de premier niveau sans
  // sous-menu doit refermer le nav (cf. boucle plus bas).
  nav.querySelectorAll('.nav-drop-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.nav-item');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      nav.querySelectorAll('.nav-item.open').forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.nav-drop-btn')?.setAttribute('aria-expanded', 'false');
        }
      });
    });
  });
  document.addEventListener('click', e => {
    if (!nav.contains(e.target)) {
      nav.querySelectorAll('.nav-item.open').forEach(item => {
        item.classList.remove('open');
        item.querySelector('.nav-drop-btn')?.setAttribute('aria-expanded', 'false');
      });
    }
  });

  nav.querySelectorAll('.nav-link:not(.nav-drop-btn), .nav-drop-link, .btn-signup').forEach(el => {
    el.addEventListener('click', () => {
      nav.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      nav.querySelectorAll('.nav-item.open').forEach(item => item.classList.remove('open'));
    });
  });
}

function markActiveNavLink() {
  // Plusieurs liens peuvent porter le même data-page (version visiteur et version membre) : on prend celui qui est visible.
  const hidden = hasMemberSession() ? '.guest-only' : '.member-only';
  const link = [...document.querySelectorAll('[data-page="' + (window.CURRENT_PAGE || 'home') + '"]')].find(a => !a.closest(hidden));
  if (!link) return;
  link.classList.add('active');
  link.closest('.nav-item')?.querySelector('.nav-drop-btn')?.classList.add('active');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// ═══════════════════════════════
// INFORMATION ET CONSENTEMENT SUR LES FORMULAIRES
// Chaque formulaire qui collecte des données personnelles ou des contenus affiche une case obligatoire avec les liens
// vers la politique de confidentialité (et les CGV pour la création de compte). Emplacement : <div data-consent="TYPE">
// (TYPE = lead | service | contact | signup | submit) ; les textes sont dans js/i18n.js (clés consent_*).
// ═══════════════════════════════
const CONSENT_DOCS = { fr: { privacy: 'politique-confidentialite.html', terms: 'cgv.html' }, en: { privacy: 'en/privacy-policy.html', terms: 'en/terms.html' } };
// Dates de « dernière mise à jour » des textes que la personne déclare avoir lus : à changer quand ces textes changent.
const CONSENT_VERSIONS = { privacy: '2026-10-28', terms: '2026-11-08' };

function consentLinks(text) {
  const docs = CONSENT_DOCS[getLang() === 'en' ? 'en' : 'fr'];
  const a = (key, label) => `<a href="${ROOT_PREFIX}${docs[key]}" target="_blank" rel="noopener">${label}</a>`;
  return text.replace('{privacy}', a('privacy', t('consent_privacy_label'))).replace('{terms}', a('terms', t('consent_terms_label')));
}
function consentHtml(kind) {
  return `<label class="consent-check"><input type="checkbox" required data-consent-box="${kind}"/><span>${consentLinks(t('consent_' + kind))}</span></label>`;
}
// (Re)construit toutes les cases de la page ; l'état coché est conservé lors d'un changement de langue.
function renderConsentSlots() {
  document.querySelectorAll('[data-consent]').forEach(el => {
    const was = el.querySelector('input[type=checkbox]');
    const checked = !!(was && was.checked);
    el.innerHTML = consentHtml(el.dataset.consent);
    if (checked) el.querySelector('input[type=checkbox]').checked = true;
  });
}
// Preuve du consentement : versions des textes lus et horodatage, jointes à la demande (e-mail) ou au compte (métadonnées).
const consentProof = () => ({ consent_privacy: CONSENT_VERSIONS.privacy, consent_terms: CONSENT_VERSIONS.terms, consent_at: new Date().toISOString() });
const consentLine = () => `\n\nConsentement : politique de confidentialité du ${CONSENT_VERSIONS.privacy} acceptée le ${new Date().toISOString()}.`;
