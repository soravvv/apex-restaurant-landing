import PropTypes from 'prop-types';
import styles from './SectionHeading.module.css';

/**
 * Eyebrow label + <h2> used at the top of content sections. The heading id
 * lets the parent <section> reference it via aria-labelledby.
 */
export default function SectionHeading({
  eyebrow, title, headingId, tone = 'light',
}) {
  return (
    <div className={tone === 'dark' ? styles.dark : styles.root}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 id={headingId} className={styles.title}>
        {title}
      </h2>
    </div>
  );
}

SectionHeading.propTypes = {
  eyebrow: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  headingId: PropTypes.string.isRequired,
  /** `dark` = light text for use on the pine background. */
  tone: PropTypes.oneOf(['light', 'dark']),
};
