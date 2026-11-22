// ═══════════════════════════════
// PAGE FICHE ENTREPRISE — URL dédiée et crawlable (?id=<company_id>),
// remplace l'ancienne modale pour le SEO : chaque entreprise référencée
// devient une page indexable individuellement par Google.
// ═══════════════════════════════
// Memes categories que js/pages/prestations.js — une entreprise dont au
// moins une categorie de produit tombe ici est une prestataire de service.
const SERVICE_CATS = [
  'Prestation de talents',
  'Développement d\'équipements',
  'Fabrication de faisceaux électriques',
  'Essais & qualification',
  'Usinage & fabrication mécanique',
  'Intégration & assemblage système',
  'Segment sol & opérations',
  'Sous-traitance électronique (EMS)',
  'Prestation IA & data',
];

document.addEventListener('DOMContentLoaded', async () => {
  await loadLayout();
  if (!requireMember('entreprise')) return;   // catalogue réservé aux comptes (js/buyer.js)
  const id = new URLSearchParams(window.location.search).get('id');
  if (!id) {
    document.getElementById('ent-body').innerHTML = `<p style="color:#C0392B">${t('ent_err_noid')}</p>`;
    return;
  }
  try {
    const [companyRow, tagsRaw, catsRaw, indsRaw] = await Promise.all([
      fetchOne('get_company_by_id', { p_id: id }, true),
      supabase('company_tags', `select=tag&company_id=eq.${id}`),
      supabase('company_product_categories', `select=category&company_id=eq.${id}`),
      // Voir backend/supabase_add_company_industries.sql — .catch() dédié
      // tant que la migration n'a pas encore été exécutée en base.
      supabase('company_industries', `select=industry&company_id=eq.${id}`).catch(() => []),
    ]);
    if (!companyRow) throw new Error('not found');
    companyRow.tags = tagsRaw.map(t => t.tag);
    companyRow.categories = catsRaw.map(c => c.category);
    companyRow.industries = indsRaw.map(i => i.industry);
    const c = mapCompany(companyRow);

    const productsRows = await fetchRpc('get_products_by_company', { p_company_id: id }, true);
    const products = productsRows.map(mapProduct);

    // Plan gratuit : seuls les TYPES d'équipements sont visibles, pas les produits (Premium : produits et caractéristiques).
    // On n'affiche que le NOMBRE de produits référencés, jamais leurs noms. Ignoré tant que le script SQL de visibilité n'est pas exécuté.
    let hiddenCount = 0;
    if (!c.premium) {
      try {
        const h = await fetchOne('get_hidden_products_count', { p_company_id: id }, true);
        hiddenCount = (h && h.hidden_count) || 0;
      } catch (e) { /* fonction absente ou indisponible : pas de mention */ }
    }
    window._entHidden = hiddenCount;

    // Caches pour re-rendu au changement de langue (voir onLangChange plus bas).
    window._entCompany = c;
    window._entProducts = products;
    renderCompany(c, products);
    logEntityView({ type: 'company', companyId: c.id, companyName: c.name, industry: c.industry });
  } catch (err) {
    console.error('Erreur chargement fiche entreprise:', err);
    if (handleMembersError(err, 'entreprise')) return;
    document.getElementById('ent-body').innerHTML = `<p style="color:#C0392B">${t('ent_err_gone')}</p>`;
  }
});

function renderCompany(c, products) {
  // Verrou "compte gratuit" (visuel, voir js/buyer.js lockBoxHtml) : les
  // détails société, les specs des cartes produit, le site officiel et la
  // demande de devis sont réservés aux comptes connectés.
  const loggedIn = typeof isBuyerLoggedIn === 'function' && isBuyerLoggedIn();
  if (!loggedIn && !window._lockViewTracked) { window._lockViewTracked = true; trackLockEvent('lock_view', 'entreprise'); }
  const isPrestataire = c.products.some(cat => SERVICE_CATS.includes(cat));
  const services = c.products.filter(cat => SERVICE_CATS.includes(cat));
  const equipmentCats = c.products.filter(cat => !SERVICE_CATS.includes(cat));

  const industryLabel = c.industries.map(taxLabel).join(' & ');
  document.title = `${c.name} — ${industryLabel} — Buy-inner`;
  const metaDesc = document.querySelector('meta[name="description"]');
  const metaFallback = getLang() === 'en'
    ? (isPrestataire ? `${c.name}, ${industryLabel} service provider` : `${c.name}, ${industryLabel} equipment manufacturer`)
    : (isPrestataire ? `${c.name}, prestataire de services ${industryLabel}` : `${c.name}, équipementier ${industryLabel}`);
  if (metaDesc) metaDesc.setAttribute('content', (localize(c.desc, c.descEn) || metaFallback).slice(0, 160));

  document.getElementById('ent-header').innerHTML = `
    <h1 class="page-title"><span style="display:inline-flex;width:40px;height:40px;vertical-align:middle;align-items:center;justify-content:center;margin-right:10px;border-radius:9px;background:rgba(0,0,0,.04);overflow:hidden">${companyLogoHtml(c, 40)}</span>${escapeHtml(c.name)}</h1>
    <p class="page-subtitle">${escapeHtml(countryLabel(c.country))} · ${escapeHtml(c.hq)} — ${escapeHtml(industryLabel)}</p>
  `;

  document.getElementById('ent-body').innerHTML = `
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px">
      ${c.premium ? `<span class="badge-premium">${t('badge_premium')}</span>` : ''}
      ${c.claimed ? `<span class="badge-verified">${t('badge_verified')}</span>` : ''}
      ${isPrestataire ? `<span class="tag tag-industry">${t('tag_prestataire')}</span>` : ''}
      ${c.isSystemier ? `<span class="tag tag-industry">${t('tag_systemier')}</span>` : ''}
      ${c.industries.map(ind => `<span class="tag tag-industry">${escapeHtml(taxLabel(ind))}</span>`).join('')}
    </div>
    ${!c.premium ? (c.claimed ? `
    <div class="claim-banner gold">
      <span style="font-size:16px">⭐</span>
      <p>${t('ent_registered_text')} <strong>${escapeHtml(c.name)}</strong></p>
      <a href="pricing.html">${t('ent_premium_link')}</a>
    </div>` : `
    <div class="claim-banner">
      <span style="font-size:16px">ℹ️</span>
      <p>${t('ent_claim_text')} <strong>${escapeHtml(c.name)}</strong> ?</p>
      <a href="supplier.html">${t('ent_claim_link')}</a>
    </div>`) : ''}
    <div class="modal-section">
      <div class="modal-section-title">${t('lbl_description')}</div>
      <p style="font-size:13px;color:var(--text2);line-height:1.7;margin:0">${escapeHtml(localize(c.desc, c.descEn))}</p>
    </div>
    <div class="modal-section">
      <div class="modal-section-title">${t('prev_info')}</div>
      <div class="detail-grid">
        ${[[t('prev_founded'), loggedIn ? c.founded : '🔒'], [t('prev_employees'), loggedIn ? c.employees : '🔒'], [t('prev_sector'), industryLabel], [t('prev_hq'), [c.city, c.region].filter(Boolean).join(' · ') || c.hq]]
          .map(([l, v]) => `<div class="detail-item"><div class="detail-label">${escapeHtml(l)}</div><div class="detail-value">${escapeHtml(v)}</div></div>`).join('')}
      </div>
    </div>
    ${services.length ? `
    <div class="modal-section">
      <div class="modal-section-title">${t('presta_services_label')}</div>
      <div class="modal-tags">${services.map(s => `<span class="tag">${escapeHtml(taxLabel(s))}</span>`).join('')}</div>
    </div>` : ''}
    ${equipmentCats.length || c.tags.length ? `
    <div class="modal-section">
      <div class="modal-section-title">${t('lbl_ranges_tech')}</div>
      <div class="modal-tags">${[...equipmentCats.map(taxLabel), ...c.tags].map(g => `<span class="tag">${escapeHtml(g)}</span>`).join('')}</div>
    </div>` : ''}
    ${products.length ? `
    <div class="modal-section">
      <div class="modal-section-title">${isPrestataire ? t('presta_services_label') : t('lbl_products_referenced')}</div>
      <div class="modal-prod-grid">
        ${products.map(p => `
          <a class="modal-prod-card" href="${entityUrl('product', p.id)}" style="text-decoration:none;color:inherit;display:block">
            <div class="modal-prod-name">${escapeHtml(p.icon)} ${escapeHtml(pName(p))}</div>
            ${loggedIn ? `<div class="modal-prod-specs">${p.specs.slice(0, 2).map(s => escapeHtml(localize(s.l, s.lEn)) + ' : ' + escapeHtml(localize(s.v, s.vEn))).join(' · ')}</div>` : ''}
          </a>`).join('')}
      </div>
    </div>` : ''}
    ${!c.premium && window._entHidden ? `
    <div class="modal-section">
      <p class="spec-source" style="font-size:12.5px;color:var(--muted);line-height:1.7;margin:0">⭐ ${escapeHtml(t('ent_hidden_products').replace('{n}', window._entHidden))}</p>
    </div>` : ''}
    ${loggedIn ? '' : lockBoxHtml('')}
    <div class="modal-actions">
      ${loggedIn
        ? `<a class="btn-visit" href="${escapeHtml(c.site)}" target="_blank" rel="noopener">${t('btn_visit_site')}</a>
      <button class="btn-quote" onclick="openLeadModal('${escapeJsAttr(c.name)}', null, '${c.id}')">${t('btn_request_quote')}</button>`
        : `<a class="btn-locked" href="${lockAccountHref()}">${t('lock_site')}</a>
      <a class="btn-locked" href="${lockAccountHref()}">${t('lock_quote')}</a>`}
    </div>
  `;

  injectCompanyJsonLd(c);
}

// Re-rendu au changement de langue (voir js/i18n.js applyLang()) : le corps
// de la fiche est construit en JS, pas via data-i18n.
function onLangChange() {
  if (window._entCompany) renderCompany(window._entCompany, window._entProducts);
}

function injectCompanyJsonLd(c) {
  if (document.querySelector('script[type="application/ld+json"][data-ssr]')) return; // déjà fourni par le serveur (Worker)
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: c.name,
    description: localize(c.desc, c.descEn),
    url: c.site !== '#' ? c.site : undefined,
    address: { '@type': 'PostalAddress', addressLocality: c.hq, addressCountry: c.country },
    industry: c.industries.join(', '),
  });
  document.head.appendChild(script);
}
