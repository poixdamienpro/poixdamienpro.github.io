// ═══════════════════════════════
// FORMULAIRE DE CONTACT « Parlons de votre projet » — bas de la page services (FR et EN).
// Pages : pages/services.html, en/services.html (bloc <div id="contact-form-root">).
// La demande est enregistrée dans la table `service_requests` (même table que le formulaire
// d'accompagnement, js/pages/service-request.js) avec `service` = le sujet choisi ; les
// administrateurs la suivent dans l'onglet « Accompagnement » de pages/admin.html. Une alerte
// email part en plus vers FOUNDER_EMAIL via Web3Forms, en best-effort.
// Les messages d'erreur n'affichent aucune adresse e-mail.
// Tout lien portant data-contact-subject="<clé>" fait défiler jusqu'au formulaire et
// présélectionne ce sujet.
// ═══════════════════════════════
const CT_LANG = (document.documentElement.lang || 'fr').toLowerCase().startsWith('en') ? 'en' : 'fr';

// Clé stockée dans service_requests.service → libellés FR (admin, alerte) et EN.
const CT_SUBJECTS = {
  equipment_selection: { fr: 'Le choix de nouveaux équipements (accompagnement)', en: 'Choosing new equipment (support)' },
  directory:           { fr: "L'annuaire et le catalogue",                       en: 'The directory and catalogue' },
  rfq:                 { fr: "Les appels d'offres RFQ / RFI / RFP",              en: 'RFQ / RFI / RFP tenders' },
  premium:             { fr: "L'offre Premium",                                  en: 'The Premium plan' },
  other:               { fr: 'Autre chose',                                      en: 'Something else' },
};
// Valeur stockée (FR) → libellé affiché.
const CT_DOMAINS = {
  'Spatial': 'Space', 'Lanceurs': 'Launchers', 'Aéronautique et défense': 'Aerospace and defence', 'Drones': 'Drones',
  'Automobile et mobilité électrique': 'Automotive and e-mobility', 'Ferroviaire': 'Rail', 'Maritime': 'Maritime',
  'Énergie': 'Energy', 'Autre': 'Other',
};

const CT_TEXT = {
  fr: {
    title: 'Parlons de votre projet',
    intro: 'Dites-nous ce que vous cherchez. Nous revenons vers vous rapidement, sans engagement.',
    subject: 'Votre demande concerne',
    name: 'Nom et prénom', namePh: 'Camille Martin',
    email: 'E-mail professionnel', emailPh: 'camille.martin@entreprise.com',
    company: 'Entreprise', phone: 'Téléphone (facultatif)',
    domain: 'Domaine', domainChoose: 'Choisir…',
    message: 'Votre message', messagePh: 'Votre besoin, le contexte, ce que vous avez déjà envisagé…',
    messageShort: 'Décrivez votre besoin en quelques mots de plus.',
    submit: 'Envoyer ma demande', sending: 'Envoi…',
    okTitle: 'Demande bien reçue', okBody: 'Merci, nous revenons vers vous à l\'adresse indiquée.',
    errRate: 'Plusieurs demandes ont déjà été envoyées depuis cette adresse aujourd\'hui. Réessayez demain.',
    err: 'L\'envoi n\'a pas abouti. Réessayez dans quelques minutes.',
  },
  en: {
    title: 'Let\'s talk about your project',
    intro: 'Tell us what you are looking for. We will get back to you quickly, with no commitment.',
    subject: 'Your request is about',
    name: 'Full name', namePh: 'Camille Martin',
    email: 'Business email', emailPh: 'camille.martin@company.com',
    company: 'Company', phone: 'Phone (optional)',
    domain: 'Field', domainChoose: 'Choose…',
    message: 'Your message', messagePh: 'Your need, the context, what you have already considered…',
    messageShort: 'Describe your need in a few more words.',
    submit: 'Send my request', sending: 'Sending…',
    okTitle: 'Request received', okBody: 'Thank you, we will get back to you at the address provided.',
    errRate: 'Several requests have already been sent from this address today. Please try again tomorrow.',
    err: 'Your request could not be sent. Please try again in a few minutes.',
  },
};

function ctEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

function ctRender() {
  const root = document.getElementById('contact-form-root');
  if (!root) return;
  const T = CT_TEXT[CT_LANG];
  root.innerHTML = `
    <div class="svc-card">
      <h2 class="cat-h2" style="margin-bottom:8px">${T.title}</h2>
      <p class="cat-intro" style="margin-bottom:18px;font-size:14px">${T.intro}</p>
      <form id="ct-form" novalidate>
        <div class="lead-field"><label for="ct-subject">${T.subject}</label>
          <select id="ct-subject">${Object.keys(CT_SUBJECTS).map(k => `<option value="${k}">${ctEsc(CT_SUBJECTS[k][CT_LANG])}</option>`).join('')}</select></div>
        <div class="svc-grid">
          <div class="lead-field"><label for="ct-name">${T.name}</label><input type="text" id="ct-name" maxlength="120" autocomplete="name" placeholder="${ctEsc(T.namePh)}" required/></div>
          <div class="lead-field"><label for="ct-email">${T.email}</label><input type="email" id="ct-email" maxlength="254" autocomplete="email" placeholder="${ctEsc(T.emailPh)}" required/></div>
          <div class="lead-field"><label for="ct-company">${T.company}</label><input type="text" id="ct-company" maxlength="160" autocomplete="organization" required/></div>
          <div class="lead-field"><label for="ct-phone">${T.phone}</label><input type="tel" id="ct-phone" maxlength="40" autocomplete="tel"/></div>
        </div>
        <div class="lead-field"><label for="ct-domain">${T.domain}</label>
          <select id="ct-domain"><option value="">${T.domainChoose}</option>${Object.keys(CT_DOMAINS).map(k => `<option value="${ctEsc(k)}">${ctEsc(CT_LANG === 'en' ? CT_DOMAINS[k] : k)}</option>`).join('')}</select></div>
        <div class="lead-field"><label for="ct-message">${T.message}</label><textarea id="ct-message" rows="5" maxlength="5000" placeholder="${ctEsc(T.messagePh)}" required></textarea></div>
        <div class="svc-hp" aria-hidden="true"><label>Website<input type="text" id="ct-website" tabindex="-1" autocomplete="off"/></label></div>
        <div data-consent="contact"></div>
        <button type="submit" class="btn-submit-form" id="ct-submit">${T.submit}</button>
        <p id="ct-error" class="svc-error" role="alert" hidden></p>
      </form>
    </div>`;
  if (typeof renderConsentSlots === 'function') renderConsentSlots();
  document.getElementById('ct-form').addEventListener('submit', ctSubmit);
  document.getElementById('ct-message').addEventListener('input', () => { document.getElementById('ct-error').hidden = true; });
}

// Liens « Parler de mon projet » : défilement vers le formulaire et sujet présélectionné.
function ctBindSubjectLinks() {
  document.querySelectorAll('[data-contact-subject]').forEach(a => a.addEventListener('click', e => {
    const sel = document.getElementById('ct-subject');
    const sec = document.getElementById('contact');
    if (!sel || !sec) return;
    e.preventDefault();
    if (CT_SUBJECTS[a.dataset.contactSubject]) sel.value = a.dataset.contactSubject;
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => { const n = document.getElementById('ct-name'); if (n) n.focus({ preventScroll: true }); }, 500);
  }));
}

async function ctSubmit(e) {
  e.preventDefault();
  const T = CT_TEXT[CT_LANG];
  const v = id => document.getElementById(id).value.trim();
  const errEl = document.getElementById('ct-error');
  errEl.hidden = true;

  // Champ piège : un humain ne le voit pas ; un robot le remplit. On fait semblant de réussir.
  if (v('ct-website')) { ctShowSuccess(); return; }

  const form = document.getElementById('ct-form');
  if (!form.checkValidity()) { form.reportValidity(); return; }
  if (v('ct-message').length < 10) {
    errEl.textContent = T.messageShort; errEl.hidden = false;
    document.getElementById('ct-message').focus(); return;
  }

  const subject = CT_SUBJECTS[v('ct-subject')] ? v('ct-subject') : 'other';
  const row = {
    service: subject,
    contact_name: v('ct-name'),
    contact_email: v('ct-email'),
    contact_phone: v('ct-phone') || null,
    company: v('ct-company'),
    equipment: 'Contact · ' + CT_SUBJECTS[subject].fr, // titre de la carte dans l'admin
    target_domain: v('ct-domain') || null,
    message: v('ct-message'),
    lang: CT_LANG,
  };

  const btn = document.getElementById('ct-submit');
  btn.disabled = true; btn.textContent = T.sending;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/service_requests`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_ANON,
        'Authorization': 'Bearer ' + SUPABASE_ANON,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal',
      },
      body: JSON.stringify(row),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => null);
      throw new Error((body && (body.message || body.hint)) || ('HTTP ' + res.status));
    }
    ctNotifyFounder(row); // alerte email, best-effort : la demande est déjà enregistrée
    ctShowSuccess();
  } catch (err) {
    console.error('Erreur formulaire de contact:', err);
    btn.disabled = false; btn.textContent = T.submit;
    errEl.textContent = /RATE_LIMIT/.test(err.message) ? T.errRate : T.err;
    errEl.hidden = false;
  }
}

function ctNotifyFounder(r) {
  if (typeof WEB3FORMS_ACCESS_KEY === 'undefined') return;
  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `Contact Buy-inner · ${CT_SUBJECTS[r.service].fr} · ${r.company}`,
      from_name: 'Buy-inner',
      to: FOUNDER_EMAIL,
      name: r.contact_name,
      email: r.contact_email,
      company: r.company,
      message:
        `Formulaire de contact (page services)\nSujet : ${CT_SUBJECTS[r.service].fr}\n` +
        `Domaine : ${r.target_domain || '—'}\nTéléphone : ${r.contact_phone || '—'}\nLangue : ${r.lang}\n\n` +
        `${r.message}\n\nÀ suivre dans l'onglet « Accompagnement » de pages/admin.html.` +
        (typeof consentLine === 'function' ? consentLine() : ''),
    }),
  }).catch(() => {});
}

function ctShowSuccess() {
  const T = CT_TEXT[CT_LANG];
  document.getElementById('contact-form-root').innerHTML = `
    <div class="svc-card"><div class="lead-success">
      <div class="icon">✅</div>
      <h3>${T.okTitle}</h3>
      <p>${T.okBody}</p>
    </div></div>`;
}
