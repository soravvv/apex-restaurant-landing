import { BRAND, FOOTER, SECTION_IDS } from '../../../content/siteContent';
import styles from './Footer.module.css';

/**
 * Site footer: brand line, quick links, reference-only contact address and
 * copyright. The email is shown as plain text on purpose: the brief says it
 * is reference-only and must not be used to send messages.
 */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <p className={styles.brand}>{BRAND.shortName}</p>
          <p className={styles.tagline}>{BRAND.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <ul className={styles.links}>
            {FOOTER.links.map((link) => (
              <li key={link.label}>
                <a className={styles.link} href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <address id={SECTION_IDS.contact} className={styles.contact}>
          <span className={styles.contactLabel}>Contact</span>
          <span className={styles.email}>{BRAND.contactEmail}</span>
          <span className={styles.note}>{FOOTER.contactNote}</span>
        </address>

        <p className={styles.copyright}>{BRAND.copyright}</p>
      </div>
    </footer>
  );
}
