// ═══════════════════════════════
// CONFIGURATION SUPABASE
// Passe par www.buy-inner.com/api (Worker Cloudflare, voir
// cloudflare/supabase-proxy-worker.js) au lieu de *.supabase.co direct —
// certains reseaux d'entreprise bloquent ce domaine par categorie.
// ═══════════════════════════════
const SUPABASE_URL    = 'https://www.buy-inner.com/api';
const SUPABASE_ANON   = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB6ZWp4d3J0c2dsbWlpdGJocGpyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE0MTEwNTMsImV4cCI6MjA5Njk4NzA1M30.-SpxNs7G_5nEuZCXL68lNVcCzFTyiaZc93dViix76Ok';     // clé publique anon

// ═══════════════════════════════
// PHOTOS DE PRODUITS — affichage suspendu
// Une photo de produit est protégée par le droit d'auteur : l'afficher suppose l'accord de son titulaire. Les photos
// actuellement en base (38, sur trois entreprises non revendiquées) ont été copiées sans accord écrit : elles ne sont
// plus affichées. Les fichiers restent dans le stockage, rien n'est supprimé.
// Remettre à `true` (ICI et dans cloudflare/supabase-proxy-worker.js, même nom) uniquement quand :
//   - les CGV contiennent la clause de licence des fournisseurs sur les images qu'ils déposent ;
//   - le formulaire de soumission exige la case « je suis titulaire des droits ou autorisé » ;
//   - les photos conservées ont l'accord écrit de l'entreprise concernée.
// ═══════════════════════════════
const SHOW_PRODUCT_PHOTOS = false;

// ═══════════════════════════════
// EMAILS TRANSACTIONNELS — relayés par le Worker Cloudflare
// (/api/send-email -> Resend, clé secrète côté Worker, voir
// cloudflare/supabase-proxy-worker.js). Best-effort à chaque site
// d'appel : un échec ne doit jamais bloquer le flux principal (soumission,
// approbation...), on logue juste l'erreur en console.
//
// Le Worker contrôle QUI peut envoyer QUOI (route publique) :
//   * submission_confirmation : exige extra.submissionId (id de la soumission
//     qui vient d'être créée) ; le contenu de l'email vient de la base.
//   * submission_approved / claim_approved : exige extra.token (session admin).
// ═══════════════════════════════
async function sendTransactionalEmail(type, to, params, extra = {}) {
  try {
    const headers = { 'Content-Type': 'application/json' };
    if (extra.token) headers['Authorization'] = 'Bearer ' + extra.token;
    const res = await fetch(`${SUPABASE_URL}/send-email`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ type, to, params, submissionId: extra.submissionId }),
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
  } catch (err) {
    console.error(`Erreur envoi email transactionnel (${type}):`, err);
  }
}

// ═══════════════════════════════
// DATA — chargée depuis Supabase
// ═══════════════════════════════
let INDUSTRIES = [];
let PROD_CATS  = [];
let COMPANIES  = [];
let PRODUCTS   = [];
const PLANS = [
  {name:"Acheteur",price:"Gratuit",period:"pour toujours",highlight:false,target:"annuaire",desc:"Pour les ingénieurs et acheteurs qui sourcent des équipements.",cta:"Explorer gratuitement",ctaClass:"secondary",features:[
    {ok:true, text:"Annuaire, fiches complètes, datasheets et carte des fournisseurs avec un compte gratuit"},
    {ok:true, text:"Filtres par industrie et catégorie"},
    {ok:true, text:"Comparaison illimitée (4 produits)"},
    {ok:true, text:"Demandes de devis illimitées, formulaire prérempli"},
    {ok:true, text:"Aucune carte bancaire requise"}
  ]},
  {name:"Fournisseur · Référencement",price:"Gratuit",period:"pour toujours",highlight:true,target:"submit",desc:"Votre entreprise référencée gratuitement. Vous ne payez que sur résultat.",cta:"Référencer mon entreprise",ctaClass:"primary",features:[
    {ok:true, text:"Fiche entreprise avec vos types d'équipements, visible de tous les acheteurs"},
    {ok:true, text:"1 compte fournisseur"},
    {ok:true, text:"Aucun paiement pour être listé ou visible"},
    {ok:true, text:"Vous choisissez d'accepter ou refuser chaque demande de contact"},
    {ok:true, text:"Payez uniquement les demandes que vous acceptez"},
    {ok:false,text:"Badge Vérifié Premium"},
    {ok:false,text:"Priorité dans les résultats de recherche"},
    {ok:false,text:"Vos produits et leurs caractéristiques visibles des acheteurs"},
    {ok:false,text:"Plusieurs comptes pour votre équipe"},
    {ok:false,text:"Accès aux dossiers RFQ / RFI / RFP"}
  ]},
  {name:"Fournisseur Premium",price:"Sur devis",period:"",highlight:false,target:"supplier",desc:"Pour les fabricants qui veulent maximiser leur visibilité et leurs leads. Disponible une fois votre entreprise revendiquée.",cta:"Demander un devis",ctaClass:"secondary",features:[
    {ok:true, text:"Tout le plan Référencement"},
    {ok:true, text:"Badge ★ PREMIUM et mise en avant prioritaire"},
    {ok:true, text:"Profil enrichi : vidéo, datasheets, certifications"},
    {ok:true, text:"Dashboard analytics : vues, clics, demandes"},
    {ok:true, text:"Équipe : jusqu'à 20 comptes, invitations par email"},
    {ok:true, text:"Vos produits et leurs caractéristiques visibles de tous les acheteurs"},
    {ok:true, text:"Accès aux dossiers RFQ / RFI / RFP : consulter et répondre (déposer pour les systémiers)"},
    {ok:true, text:"Support dédié à l'intégration"}
  ]},
];

const PLANS_EN = [
  {name:"Buyer",price:"Free",period:"forever",highlight:false,target:"annuaire",desc:"For engineers and buyers sourcing equipment.",cta:"Explore for free",ctaClass:"secondary",features:[
    {ok:true, text:"Directory, full specs, datasheets and supplier map with a free account"},
    {ok:true, text:"Filters by industry and category"},
    {ok:true, text:"Unlimited comparison (4 products)"},
    {ok:true, text:"Unlimited quote requests, prefilled form"},
    {ok:true, text:"No credit card required"}
  ]},
  {name:"Supplier · Listing",price:"Free",period:"forever",highlight:true,target:"submit",desc:"Your company listed for free. You only pay on results.",cta:"List my company",ctaClass:"primary",features:[
    {ok:true, text:"Company page with your equipment types, visible to every buyer"},
    {ok:true, text:"1 supplier account"},
    {ok:true, text:"No payment to be listed or visible"},
    {ok:true, text:"You choose to accept or decline each contact request"},
    {ok:true, text:"Pay only for the requests you accept"},
    {ok:false,text:"Verified Premium badge"},
    {ok:false,text:"Priority in search results"},
    {ok:false,text:"Your products and their specs visible to buyers"},
    {ok:false,text:"Multiple accounts for your team"},
    {ok:false,text:"Access to RFQ / RFI / RFP files"}
  ]},
  {name:"Supplier Premium",price:"On quote",period:"",highlight:false,target:"supplier",desc:"For manufacturers who want to maximize their visibility and leads. Available once your company has been claimed.",cta:"Request a quote",ctaClass:"secondary",features:[
    {ok:true, text:"Everything in the Listing plan"},
    {ok:true, text:"★ PREMIUM badge and priority placement"},
    {ok:true, text:"Enriched profile: video, datasheets, certifications"},
    {ok:true, text:"Analytics dashboard: views, clicks, requests"},
    {ok:true, text:"Team: up to 20 accounts, invitations by email"},
    {ok:true, text:"Your products and their specs visible to every buyer"},
    {ok:true, text:"Access to RFQ / RFI / RFP files: browse and respond (post, for system integrators)"},
    {ok:true, text:"Dedicated onboarding support"}
  ]},
];
const FAQ_EN = [
  {q:"Do I have to pay to have my company listed?",a:"No. Basic listing is, and will always be, free: your company page and the types of equipment you make. You never pay to be listed or visible in the directory. Visibility of your products and their specs, RFQ access and team accounts come with the Premium plan."},
  {q:"How does pay-per-lead work?",a:"When an engineer requests a quote on your page, we offer you the contact. You choose to accept it (the rate is shown before you accept) or decline it at no cost. No invoice is ever sent without your explicit agreement."},
  {q:"Do buyers have to pay to see specs or contact a supplier?",a:"No. Buyer access is entirely free. The directory, the full technical sheets, the datasheets and the supplier map are available with a free account. Quote requests are unlimited, with no credit card."},
  {q:"How does the supplier Premium badge work?",a:"Your company appears at the top of relevant results, with a gold frame and the ★ PREMIUM badge. Premium is offered on quote."},
  {q:"Can several people from my company manage the listing?",a:"The free Listing plan includes one supplier account. With Premium, the company administrator can invite up to 20 colleagues (sales, management…) by email. They get the same access to products, quote requests and statistics, and the administrator can remove an account at any time."},
  {q:"Who can access RFQ / RFI / RFP files?",a:"Companies on the Premium plan: they can browse the files posted by system integrators, sign the confidentiality agreement and respond. Posting a file is also reserved for Premium system integrators."},
  {q:"What if my company is listed without my knowledge?",a:"Unclaimed profiles are built from public data (websites, datasheets). You can claim them for free at any time, or ask for their removal."},
  {q:"Is the site indexed on Google?",a:"Our guides, news and presentation pages are. The company and product pages are reserved for registered accounts and are not indexed."},
];
const FAQ = [
  {q:"Dois-je payer pour que mon entreprise soit référencée ?",a:"Non. Le référencement de base est et restera toujours gratuit : votre fiche entreprise et les types d'équipements que vous fabriquez. Vous ne payez jamais pour être listé ou visible dans l'annuaire. La visibilité de vos produits et de leurs caractéristiques, l'accès aux RFQ et les comptes d'équipe sont inclus dans l'offre Premium."},
  {q:"Comment fonctionne le paiement par lead ?",a:"Quand un ingénieur demande un devis sur votre fiche, nous vous proposons le contact. Vous choisissez de l'accepter (le tarif vous est indiqué avant l'acceptation) ou de le refuser, sans frais. Aucune facture n'est jamais envoyée sans votre accord explicite."},
  {q:"Les acheteurs doivent-ils payer pour voir les specs ou contacter un fournisseur ?",a:"Non. L'accès acheteur est entièrement gratuit. L'annuaire, les fiches techniques complètes, les datasheets et la carte des fournisseurs sont accessibles avec un compte gratuit. Les demandes de devis sont illimitées, sans carte bancaire."},
  {q:"Comment fonctionne le badge Premium fournisseur ?",a:"Votre entreprise apparaît en tête des résultats pertinents, avec un encadré doré et le badge ★ PREMIUM. Premium est proposé sur devis."},
  {q:"Plusieurs personnes de mon entreprise peuvent-elles gérer la fiche ?",a:"Le plan Référencement gratuit inclut un compte fournisseur. Avec Premium, l'administrateur de l'entreprise peut inviter jusqu'à 20 collègues (commerciaux, direction…) par email : ils accèdent aux mêmes produits, demandes de devis et statistiques, et l'administrateur peut retirer un accès à tout moment."},
  {q:"Qui peut accéder aux dossiers RFQ / RFI / RFP ?",a:"Les entreprises ayant l'offre Premium : elles consultent les dossiers déposés par les systémiers, signent l'accord de confidentialité et répondent. Le dépôt d'un dossier est aussi réservé aux systémiers Premium."},
  {q:"Que se passe-t-il si mon entreprise est listée sans que je le sache ?",a:"Les fiches non revendiquées sont construites à partir de données publiques (sites, datasheets). Vous pouvez les revendiquer gratuitement à tout moment, ou demander leur retrait."},
  {q:"Le site est-il indexé sur Google ?",a:"Oui pour nos guides, nos actualités et nos pages de présentation. Les fiches entreprise et produit sont réservées aux comptes inscrits et ne sont pas indexées."},
];


// ═══════════════════════════════
// STATE
// ═══════════════════════════════
const FOUNDER_EMAIL = 'poixdamien.pro@gmail.com'; // destinataire des demandes de devis, envoyées via Web3Forms (js/leads.js)
const WEB3FORMS_ACCESS_KEY = '42d71ca2-5e99-4737-927b-4e5e9eee3ba9'; // clé publique Web3Forms — sans risque d'être exposée côté client, par design (web3forms.com)
let annIndustry = 'all';
let annCat = 'all';
let catGroup = 'all';
let catSubCat = 'all';
let catInd = 'all';
let compareIds = [];
let currentPage = 'home';
let leadTarget = null;
