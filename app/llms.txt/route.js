import { SITE_URL, company, contact } from '@/data/site';
import { combinedPrice, coverPath, formatPrice, plans, addons } from '@/data/plans';
import { faqCategories } from '@/data/faqs';
import { sortedInsights } from '@/data/insights';

// A plain-text summary of the site for AI search tools, at /llms.txt. Built from the same
// data as the pages, so prices, contact details and articles stay in step.
export const dynamic = 'force-static';

const link = (label, path, note) => `- [${label}](${SITE_URL}${path})${note ? `: ${note}` : ''}`;

export function GET() {
  const text = [
    '# EVO',
    '',
    '> EVO is a UK company that provides a fully managed, technology-led repairs and maintenance service for housing associations, councils and Build to Rent landlords, through fixed-price subscription plans.',
    '',
    'Residents report repairs in the EVO Living App, or by phone, WhatsApp or email. EVO matches each job to an accredited tradesperson and manages it to completion. Landlords see every repair in the EVO MARS platform. All work has a 12-month warranty.',
    '',
    '## Key facts',
    `- Legal name: ${company.legalName}, company number ${company.companyNumber}`,
    `- Registered office: ${company.registeredOffice}`,
    `- Contact: ${contact.salesEmail}, ${contact.salesPhone}`,
    `- Helpdesk: ${contact.helpdeskHours}. Emergencies are answered 24 hours a day.`,
    '',
    '## Plans and pricing',
    'Prices are per home per month, plus VAT.',
    ...plans.map((p) => {
      const price = combinedPrice('standard', p.id);
      return link(p.name, coverPath(p.id), `${price == null ? p.priceLabel : formatPrice(price)}. ${p.summary}`);
    }),
    ...addons.map((a) => link(a.name, coverPath(a.id), a.summary)),
    '',
    '## Main pages',
    link('How it works', '/how-it-works', 'The apps, the MARS platform and the journey of a repair.'),
    link('Plans and pricing', '/pricing', 'All plans, optional cover and common questions.'),
    link('Housing associations and councils', '/who-we-help/housing', 'Managed repairs for social landlords.'),
    link('Build to Rent', '/who-we-help/build-to-rent', 'Managed repairs for Build to Rent and institutional landlords.'),
    link('Statutory compliance', '/compliance/statutory', 'Safety checks and certificates for homes and blocks.'),
    link('Regulatory compliance', '/compliance/regulatory', "Awaab's Law, damp and mould, and the consumer standards."),
    link('Case studies', '/case-studies', 'IDS and B&D Reside.'),
    link('About', '/about', 'Who EVO is, the board and the team.'),
    link('Residents', '/residents', 'How residents report and track a repair.'),
    link('Trades', '/trades', 'How tradespeople join the EVO network.'),
    link('Contact', '/contact'),
    '',
    '## Questions and answers',
    ...faqCategories.map((c) => link(c.title || c.label || c.name || c.slug, `/faqs/${c.slug}`)),
    '',
    '## Insights',
    ...sortedInsights().map((a) => link(a.title, `/insights/${a.slug}`)),
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
