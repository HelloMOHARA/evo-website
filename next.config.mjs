/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      // Brief section 4: keep old URLs working with 301s
      { source: '/about/how-we-do-it', destination: '/how-it-works', statusCode: 301 },
      { source: '/who-we-help/landlords-and-agents', destination: '/', statusCode: 301 },
      { source: '/damp-and-mould', destination: '/compliance/regulatory#damp-and-mould', statusCode: 301 },
      { source: '/newsletters', destination: '/insights/newsletters', statusCode: 301 },
      { source: '/faqs', destination: '/faqs/residents', statusCode: 301 },
      { source: '/faqs/landlords', destination: '/faqs/landlords-and-property-managers', statusCode: 301 },
      { source: '/faqs/property-managers', destination: '/faqs/landlords-and-property-managers', statusCode: 301 },
      { source: '/download-sign-up', destination: '/renters-rights-guide', statusCode: 301 },
      {
        source: '/sectors/private-landlords-and-agents',
        destination: '/',
        statusCode: 301,
      },

      // Products absorbed into How it works (map, page 01). The three app pages were
      // 95 to 122 words each and repeated the cards they linked from; the hub carried
      // the same H1 as How it works, word for word.
      { source: '/products', destination: '/how-it-works', statusCode: 301 },
      { source: '/products/overview', destination: '/how-it-works', statusCode: 301 },
      { source: '/products/living-app', destination: '/how-it-works#living-app', statusCode: 301 },
      { source: '/products/dashboard', destination: '/how-it-works#dashboard', statusCode: 301 },
      { source: '/products/trades-app', destination: '/how-it-works#trades-app', statusCode: 301 },

      // Five About pages become one. The four children are now sections with anchors,
      // so an old link still lands on the right part of the page.
      { source: '/about/what-we-do', destination: '/how-it-works', statusCode: 301 },
      { source: '/about/why-we-do-it', destination: '/about#why-we-do-it', statusCode: 301 },
      { source: '/about/who-we-are', destination: '/about#who-we-are', statusCode: 301 },
      { source: '/about/trust', destination: '/about', statusCode: 301 },

      // Three case study pages become one scrolling page with deep anchors, so a
      // prospect can still be sent straight to IDS.
      { source: '/case-studies/ids', destination: '/case-studies#ids', statusCode: 301 },
      { source: '/case-studies/bd-reside', destination: '/case-studies#bd-reside', statusCode: 301 },

      // Live URLs found in evo-pm.com/sitemap.xml that the rebuild had nowhere to send.
      { source: '/login', destination: 'https://app.evo-pm.com', statusCode: 301 },
      { source: '/newsletter-sign-up', destination: '/insights/newsletters', statusCode: 301 },
      // All 34 newsletter issue pages 500 on the current site, so there is no content to
      // move. Every old issue URL lands on the archive page rather than 404ing.
      { source: '/newsletters/:slug', destination: '/insights/newsletters', statusCode: 301 },
      { source: '/newsletter-sign-up/confirmation', destination: '/insights/newsletters', statusCode: 301 },
      { source: '/download-sign-up/confirmation', destination: '/renters-rights-guide', statusCode: 301 },
      { source: '/crowdfunding-qa', destination: '/about', statusCode: 301 },

      // Careers, Investors and Partners were eighteen words each. An empty page reads
      // worse than no page. Off until there is something to say.
      { source: '/careers', destination: '/about', statusCode: 301 },
      { source: '/investors', destination: '/about', statusCode: 301 },
      { source: '/partners', destination: '/contact', statusCode: 301 },

      // Six sector pages become three under /who-we-help (addendum v2, section 3).
      { source: '/sectors', destination: '/who-we-help/housing', statusCode: 301 },
      { source: '/sectors/housing-associations', destination: '/who-we-help/housing', statusCode: 301 },
      { source: '/sectors/local-authorities', destination: '/who-we-help/housing', statusCode: 301 },
      { source: '/sectors/build-to-rent', destination: '/who-we-help/build-to-rent', statusCode: 301 },
      { source: '/sectors/landlords', destination: '/', statusCode: 301 },
      { source: '/sectors/letting-agents', destination: '/', statusCode: 301 },

      // Live URLs with nowhere to land (gap review, section 1.3).
      { source: '/pricing/landlord-plans', destination: '/pricing', statusCode: 301 },
      { source: '/pricing/letting-agent-plans', destination: '/pricing', statusCode: 301 },
      { source: '/pricing/housing-association-plans', destination: '/pricing', statusCode: 301 },
      { source: '/pricing/local-authority-plans', destination: '/pricing', statusCode: 301 },
      { source: '/pricing/build-to-rent-plans', destination: '/pricing', statusCode: 301 },

      // Older addresses that evo-pm.com still redirects, carried over December 2026. Each one
      // goes straight to its final page. The investor addresses are left out until EVO
      // decides where the investor area will live.
      { source: '/insights/how-to-choose-the-right-property-management-co', destination: '/insights/how-to-choose-the-right-property-management-company', statusCode: 301 },
      { source: '/insights/evo-listed-as-a-top-expert-by-the-sunday-times', destination: '/insights/evo-listed-as-a-top-expert-by-the-times', statusCode: 301 },
      { source: '/insights/eviction-process-in-the-uk-a-comprehensive-guide-for-landlords-and-social-housing-associations-in-2024', destination: '/insights/how-many-warnings-before-eviction-uk-a-guide-to-the-eviction-process-for-landlords-and-housing-associations', statusCode: 301 },
      { source: '/sectors/built-to-rent', destination: '/who-we-help/build-to-rent', statusCode: 301 },
      { source: '/faqs/platform-support', destination: '/faqs/platform-information', statusCode: 301 },
      { source: '/insights/a-landlord-s-guide-to-joint-tenants', destination: '/insights/a-landlord-s-guide-to-joint-tenancies', statusCode: 301 },
      { source: '/evo-insights123', destination: '/insights', statusCode: 301 },
      { source: '/insights/gas-safe-building-compliance-regulations-certificate-what-landlords-need-to-know-in-2023', destination: '/insights/gas-safe-building-compliance-regulations-certificate-what-landlords-need-to-know-in-2025', statusCode: 301 },
      { source: '/insights/gas-safe-building-compliance-regulations-certificate-what-landlords-need-to-know-in-2022', destination: '/insights/gas-safe-building-compliance-regulations-certificate-what-landlords-need-to-know-in-2025', statusCode: 301 },
      { source: '/insights/getting-the-job-done-10-financial-and-legal-experts-ready-to-lend-a-helping-hand', destination: '/insights/evo-listed-as-a-top-expert-by-the-times', statusCode: 301 },
      { source: '/evo-insights/inquiry-into-private-rental-sector-publishes-findings', destination: '/insights/inquiry-into-private-rental-sector-publishes-findings', statusCode: 301 },
      { source: '/evo-insights/the-tenant-experience-and-why-it-matters', destination: '/insights/the-tenant-experience-and-why-it-matters', statusCode: 301 },
      { source: '/faqs5/terms-conditions', destination: '/faqs/terms-conditions', statusCode: 301 },
      { source: '/crowdfunding-q-a', destination: '/about', statusCode: 301 },
      { source: '/insights/property-management-agencies-how-to-choose-the-right-one', destination: '/insights/how-to-choose-the-right-property-management-company', statusCode: 301 },
      { source: '/evo-insights/test', destination: '/insights/the-tenant-experience-and-why-it-matters', statusCode: 301 },
      { source: '/job-vacancies', destination: '/about', statusCode: 301 },
      { source: '/faqs5', destination: '/faqs/residents', statusCode: 301 },
      { source: '/insights/the-ultimate-guide-to-tenant-screening-for-social-housing-landlords', destination: '/insights/tenant-checks-for-landlords-how-social-housing-providers-can-screen-residents', statusCode: 301 },
      { source: '/insights/how-to-choose-the-right-property-management-firm', destination: '/insights/how-to-choose-the-right-property-management-company', statusCode: 301 },
      { source: '/pricing/housing-association-local-authority-plans', destination: '/pricing', statusCode: 301 },
      { source: '/insights/landlord-news-failing-landlords-to-expect-ofsted-style-inspections-and-unlimited-fines', destination: '/insights/failing-landlords-to-expect-ofsted-style-inspections-and-unlimited-fines', statusCode: 301 },
      { source: '/faqs5/landlords', destination: '/faqs/landlords-and-property-managers', statusCode: 301 },
      { source: '/evo-insights123/insight-2', destination: '/insights/inquiry-into-private-rental-sector-publishes-findings', statusCode: 301 },
      { source: '/evo-insights123/insight-1', destination: '/insights/the-tenant-experience-and-why-it-matters', statusCode: 301 },
      { source: '/insights/insight-2', destination: '/insights/inquiry-into-private-rental-sector-publishes-findings', statusCode: 301 },
      { source: '/insights/kate-davies-cbe-joins-the-board-of-digital-repair-firm-evo', destination: '/insights/kate-davies-cbe-frics-joins-the-board-of-digital-repair-firm-evo', statusCode: 301 },
      { source: '/evo-insights', destination: '/insights', statusCode: 301 },
      { source: '/insights/electrical-installation-condition-report-eicr-what-landlords-need-to-know-in-2022', destination: '/insights/electrical-installation-condition-report-eicr-guidance-what-landlords-need-to-know-in-2025', statusCode: 301 },
      { source: '/insights/reactive-vs-planned-repairs-in-social-housing', destination: '/insights/reactive-vs-planned-repairs-in-social-housing-how-landlords-can-reduce-reactive-maintenance-costs', statusCode: 301 },
      { source: '/evo-insights/the-minimum-energy-efficiency-standards-are-changing-what-landlords-need-to-know', destination: '/insights/energy-efficiency-standards-are-changing', statusCode: 301 },
      { source: '/products/services-app', destination: '/how-it-works#trades-app', statusCode: 301 },
      { source: '/insights/what-is-the-social-housing-decarbonisation-fund', destination: '/insights/warm-homes-social-housing-fund-replaces-the-social-housing-decarbonisation-fund', statusCode: 301 },
      { source: '/insights/property-management-agencies-how-to-choose-the-right-one-in-2022', destination: '/insights/how-to-choose-the-right-property-management-company', statusCode: 301 },
      { source: '/insights/accessible-housing-kitchen-and-bathroom-adaptations-for-disabled-residents', destination: '/insights/accessible-housing-adapting-disabled-residents-properties', statusCode: 301 },
      { source: '/pricing/estate-agent-plans', destination: '/pricing', statusCode: 301 },
      { source: '/insights/evo-client-case-study-in-inside-housing-magazine', destination: '/insights/evo-client-case-study-in-inside-housing-magazine-highlighting-the-benefit-of-going-digital-for-repairs-and-maintenance', statusCode: 301 },
      { source: '/insights/end-of-tenancy-cleaning-laws-uk-a-guide-for-housing-associations', destination: '/insights/end-of-tenancy-cleaning-laws-uk-2026-guide-for-housing-associations', statusCode: 301 },
      { source: '/faqs5/residents', destination: '/faqs/residents', statusCode: 301 },
      { source: '/insights/the-renters-reform-bill-2022-everything-you-need-to-know', destination: '/insights/the-renters-reform-bill-2023-everything-you-need-to-know', statusCode: 301 },
      { source: '/faqs5/company-information', destination: '/faqs/company-information', statusCode: 301 },
      { source: '/insights/electrical-installation-condition-report-eicr', destination: '/insights/electrical-installation-condition-report-eicr-guidance-what-landlords-need-to-know-in-2025', statusCode: 301 },
      { source: '/evo-insights/insight-1', destination: '/insights/the-tenant-experience-and-why-it-matters', statusCode: 301 },
      { source: '/sectors/estate-agents', destination: '/', statusCode: 301 },
      { source: '/faqs5/platform-information', destination: '/faqs/platform-information', statusCode: 301 },
      { source: '/faqs5/trades-service', destination: '/faqs/trades-service', statusCode: 301 },
      { source: '/faqs5/property-managers', destination: '/faqs/landlords-and-property-managers', statusCode: 301 },
      { source: '/faqs/service-professionals', destination: '/faqs/trades-service', statusCode: 301 },
      { source: '/insights/insight-1', destination: '/insights/the-tenant-experience-and-why-it-matters', statusCode: 301 },
      { source: '/insights/repairs-culture-in-social-housing', destination: '/insights/repairs-culture-in-social-housing-why-2026-is-a-turning-point', statusCode: 301 },
      { source: '/evo-insights/insight-2', destination: '/insights/inquiry-into-private-rental-sector-publishes-findings', statusCode: 301 },
      { source: '/testimonials', destination: '/case-studies', statusCode: 301 },
      { source: '/testimonials/:slug', destination: '/case-studies', statusCode: 301 },
    ];
  },

  // Security headers. A site selling compliance should not be missing the cheap ones, and
  // a procurement team's security questionnaire asks about them by name.
  //
  // Deliberately NOT included: a Content-Security-Policy. Next.js needs nonces for its
  // inline bootstrap script, and a CSP written without them silently breaks the page for
  // real visitors while looking fine in a build. It is worth doing properly as its own
  // change, with the report-only header first.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Stop browsers guessing a file is something other than its declared type.
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Send the origin but not the path to other sites, so resident-facing URLs do
          // not leak into third-party referrer logs.
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Nothing on this site needs to be framed by anyone else.
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // No page here uses a camera, microphone or location.
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          // HTTPS only, including subdomains. Vercel already serves HSTS; stating it here
          // means it travels with the app if it is ever hosted elsewhere.
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
        ],
      },
    ];
  },
};

export default nextConfig;
