import { HERO, SECTION_IDS } from '../../../content/siteContent';
import buttons from '../../../styles/buttons.module.css';
import styles from './Hero.module.css';

/** Opening section: the page's only <h1>, two calls to action and the hero art. */
export default function Hero() {
  return (
    <section id={SECTION_IDS.home} className={styles.section} aria-labelledby="hero-heading">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{HERO.eyebrow}</p>
          <h1 id="hero-heading" className={styles.title}>
            {HERO.headlineLines.map((line) => (
              <span key={line} className={styles.titleLine}>
                {line}
              </span>
            ))}
          </h1>
          <p className={styles.body}>{HERO.body}</p>
          <div className={styles.actions}>
            <a className={buttons.primary} href={HERO.primaryCta.href}>
              {HERO.primaryCta.label}
            </a>
            <a className={buttons.secondary} href={HERO.secondaryCta.href}>
              {HERO.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className={styles.media}>
          {/* Largest Contentful Paint element: loaded eagerly and preloaded
              from index.html. width/height reserve space (no layout shift). */}
          <img
            src={HERO.image.src}
            alt={HERO.image.alt}
            width={HERO.image.width}
            height={HERO.image.height}
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
