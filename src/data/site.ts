import { url } from '../lib/url';

// Central place for firm details and shared content.
// Update contact details here and every page/footer picks them up.

export const site = {
  name: 'Trustnex Business Solutions',
  legalName: 'Trustnex Business Solutions L.L.C.',
  phone: '+971 4 234 5678',
  phoneHref: 'tel:+97142345678',
  mobile: '+971 50 123 4567',
  whatsappHref: 'https://wa.me/971501234567',
  email: 'info@trustnexsolutions.com',
  website: 'www.trustnexsolutions.com',
  addressShort: 'Sultan Business Center, Oud Metha, Dubai, UAE',
  addressFull: 'Suite 408, Sultan Business Center, Oud Metha, P.O. Box 48212, Dubai, UAE',
  mapQuery: 'Sultan Business Centre, Oud Metha, Dubai',
  hoursShort: 'Sun – Thu: 08:30 – 18:00 GST',
  jurisdictions: 'ADGM • DIFC • MAINLAND',
  licenses: [
    { title: 'DED Licensed Entity', detail: 'License No. CN-8492041-DXB' },
    { title: 'Ministry of Economy', detail: 'AML/CFT Reg. #994821' },
  ],
  footerBlurb:
    'Premier advisory and sovereign structuring firm in Dubai. Empowering international enterprises, family offices, and institutional investors across UAE mainland and free zone jurisdictions.',
};

export const nav = [
  { label: 'Home', href: url('/') },
  { label: 'About Us', href: url('/about') },
  { label: 'Services', href: url('/services') },
  { label: 'Contact Us', href: url('/contact') },
];

export const footerPractice = [
  { label: 'Mainland Company Setup', href: url('/services#corporate-support') },
  { label: 'Free Zone Incorporation', href: url('/services#corporate-support') },
  { label: 'DIFC & ADGM Foundations', href: url('/services#matrix') },
  { label: 'Golden Visa Advisory', href: url('/services#corporate-support') },
  { label: 'Corporate Bank Opening', href: url('/services#corporate-support') },
  { label: 'PRO & Gov Relations', href: url('/services#product-industry') },
];

export const footerQuick = [
  { label: 'Home Overview', href: url('/') },
  { label: 'About the Firm', href: url('/about') },
  { label: 'Service Catalogue', href: url('/services') },
  { label: 'Free Consultation', href: url('/contact#consultation') },
  { label: 'Contact Concierge', href: url('/contact') },
  { label: 'Regulatory Matrix', href: url('/services#matrix') },
];

/** The seven practice divisions, shared by Home, Services and form dropdowns. */
export const divisions = [
  {
    id: 'product-industry',
    short: 'Product & Industry',
    title: 'Product & Industry Approval',
    serviceTitle: 'Product & Industry Approval Services',
    icon: 'verified',
    summary:
      'Mandatory product clearances for domestic and international distribution across food, cosmetics, pharmaceuticals, and manufacturing sectors.',
    tags: ['Food & Cosmetics', 'GS1 Barcoding', 'Municipality • MOH • DHA', 'MOIAT Clearance'],
    cta: 'Explore Approvals Protocol',
  },
  {
    id: 'certification',
    short: 'Certification',
    title: 'Certification Services',
    serviceTitle: 'Certification Services',
    icon: 'workspace_premium',
    summary:
      'Global standardization conformity and domestic In-Country Value score maximization for competitive government tender participation.',
    tags: ['ISO 9001 / 14001 / 27001', 'National ICV Certification', 'ESMA Standards', 'CE Mark Alignment'],
    cta: 'View Certification Pathways',
  },
  {
    id: 'tax-accounting',
    short: 'Tax & Accounting',
    title: 'Tax & Accounting Services',
    serviceTitle: 'Tax & Accounting Services',
    icon: 'receipt_long',
    summary:
      'Institutional bookkeeping and meticulous adaptation to the UAE Federal Corporate Tax regime and VAT filing regulations.',
    tags: ['9% Corporate Tax Strategy', 'VAT Registration & Filing', 'Monthly Bookkeeping', 'ERP & Cloud Migration'],
    cta: 'Explore Tax Compliance',
  },
  {
    id: 'audit-assurance',
    short: 'Audit & Assurance',
    title: 'Audit & Assurance Services',
    serviceTitle: 'Audit & Assurance Services',
    icon: 'fact_check',
    summary:
      'Statutory assurance reports and internal risk evaluations conforming to FTA obligations and free zone license renewals.',
    tags: ['Statutory External Audit', 'Internal Risk Diagnostics', 'License Renewal Audits', 'Liquidation Audits'],
    cta: 'Review Assurance Standards',
  },
  {
    id: 'legal-document',
    short: 'Legal & Document',
    title: 'Legal & Document Support',
    serviceTitle: 'Legal & Document Support Services',
    icon: 'gavel',
    summary:
      'Ironclad commercial contract drafting, notarization pipelines, and official translation services protecting partner capital.',
    tags: ['Shareholder Agreements', 'Board Resolutions • NOCs', 'POA Drafting & Attestation', 'Ministry Document Clearing'],
    cta: 'View Legal Services',
  },
  {
    id: 'intellectual-property',
    short: 'Intellectual Property',
    title: 'Intellectual Property Protection',
    serviceTitle: 'Intellectual Property Services',
    icon: 'copyright',
    summary:
      'Safeguarding intangible assets through trademark registration, patent documentation, and international brand defense.',
    tags: ['Trademark Registration', 'Copyright Protection', 'Madrid Protocol Filing', 'Infringement Opposition'],
    cta: 'Protect Brand Equity',
  },
  {
    id: 'corporate-support',
    short: 'Corporate Support',
    title: 'Corporate Concierge & Banking Support',
    serviceTitle: 'Corporate Support Services',
    icon: 'account_balance_wallet',
    summary:
      'Seamless operational lifelines by Trustnex: premier tier-1 corporate banking accounts, prestigious prime commercial office sourcing, trade license renewals, structural amendments, and high-net-worth investor immigration documentation.',
    tags: ['Emirates NBD • FAB • Wio Setup', 'Prime Office & Ejari Leasing', 'Trade License Renewal & Amendments', '10-Year UAE Golden Visa Advisory'],
    cta: 'Engage Corporate Desk',
  },
] as const;
