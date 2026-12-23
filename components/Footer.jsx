import Link from 'next/link';
import { footerNav, company, social, contact } from '@/data/site';
import { frameworkLogos, accreditationLogos, awardBadges } from '@/data/logos';
import LogoStrip from './LogoStrip';

// Matches the footer on the original evo-pm.com: slate ground, orange column headings, the
// real award artwork, and every framework and accreditation logo in one place.
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="/images/brand/evo-logo-horizontal-white.png" alt="EVO" width="91" height="40" />
            <p className="footer-strap">For landlords who care</p>
            {/* One address, one number, one link. The block carried a sales email, a
                residents link, a phone number and a WhatsApp number, and Residents
                already has a column of its own further along. */}
            <p>
              <a href={`mailto:${contact.salesEmail}`}>{contact.salesEmail}</a>
              <br />
              <a href={`tel:+44${contact.salesPhone.replace(/\D/g, '').replace(/^0/, '')}`}>{contact.salesPhone}</a>
              <br />
              <Link href="/contact">Contact us</Link>
            </p>
            <ul
              className="footer-social"
              style={{
                listStyle: 'none',
                padding: 0,
                display: 'flex',
                gap: 16,
              }}
            >
              {social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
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

        {/* Award badges only, no written list (Jane, December 2026). The clients are named in the alt text. */}
        <div className="footer-awards" aria-label="Awards">
          {awardBadges && (
            <img
              src={awardBadges.src}
              alt="Housing Executive Awards 2025 winner, with IDS. Housing Digital Innovation Awards 2024 winner, with B&amp;D Reside."
              width={awardBadges.width}
              height={awardBadges.height}
              loading="lazy"
            />
          )}
        </div>

        <div className="footer-logos">
          <LogoStrip
            logos={[...frameworkLogos, ...accreditationLogos]}
            color
            label="Frameworks and accreditations"
            swipe
            hideMissing
            normalise
            normaliseArea={2900}
          />
        </div>

        <div className="footer-bottom">
          <p className="mb-0">
            {/* Registered office only. The head office is by appointment and lives on the
                contact page; two addresses in a footer is noise. */}
            © {new Date().getFullYear()} {company.legalName}, company number {company.companyNumber}. VAT{' '}
            {company.vatNumber}. Registered office: {company.registeredOffice}.
          </p>
          <ul>
            <li>
              <Link href="/terms-of-use">Terms of use</Link>
            </li>
            <li>
              <Link href="/privacy-policy">Privacy policy</Link>
            </li>
            <li>
              <Link href="/privacy-policy#cookies">Cookies</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
