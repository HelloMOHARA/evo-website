import Link from 'next/link';
import { footerNav, company, social } from '@/data/site';
import { awardBadges, footerFrameworks, footerBadges } from '@/data/logos';
import { SocialIcon } from './Icons';
import BackToTop from './BackToTop';

// The footer from the original evo-pm.com, at Jane's request (23 December 2026): logos on the
// left, three columns of links, then awards and badges, then small print and social icons.
// The links are updated for the new pages, and the company registration line is kept.
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <BackToTop />
        <div className="footer-top">
          <ul className="footer-marks">
            <li>
              <Link href="/">
                <img src="/images/brand/evo-logo-horizontal.svg" alt="EVO home" width="309" height="142" />
              </Link>
            </li>
            {footerFrameworks.map((l) => (
              <li key={l.name}>
                <img src={l.src} alt={l.name} width={l.width} height={l.height} loading="lazy" />
              </li>
            ))}
          </ul>
          <div className="footer-cols">
            {footerNav.map((col) => (
              <div key={col.heading}>
                <h2>{col.heading}</h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-badges">
          {/* One picture holding both award logos, with a link over each. */}
          <div className="footer-awards">
            <img src={awardBadges.src} alt="" width={awardBadges.width} height={awardBadges.height} loading="lazy" />
            <Link
              href="/insights/ids-and-evo-s-transformative-partnership-is-recognised-at-the-housing-executive-awards"
              aria-label="Housing Executive Awards 2025 winner, with IDS"
            />
            <Link
              href="/insights/bd-reside-and-evo-win-at-the-housing-digital-awards"
              aria-label="Housing Digital Innovation Awards 2024 winner, with B&D Reside"
            />
          </div>
          <img
            className="footer-accreditations"
            src={footerBadges.src}
            alt={footerBadges.name}
            width={footerBadges.width}
            height={footerBadges.height}
            loading="lazy"
          />
        </div>

        <div className="footer-bottom">
          <ul className="footer-legal">
            <li>
              © <strong>EVO {new Date().getFullYear()}</strong>. All rights reserved.
            </li>
            <li>
              <Link href="/terms-of-use">Terms of use</Link>
            </li>
            <li>
              <Link href="/privacy-policy">Privacy policy</Link>
            </li>
            <li>
              <Link href="/privacy-policy#cookies">Cookies</Link>
            </li>
          </ul>
          <ul className="footer-social">
            {social.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`EVO on ${s.label}`}>
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-registration">
          {company.legalName}, company number {company.companyNumber}. VAT {company.vatNumber}. Registered office:{' '}
          {company.registeredOffice}.
        </div>
      </div>
    </footer>
  );
}
