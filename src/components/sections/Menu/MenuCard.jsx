import PropTypes from 'prop-types';
import { MENU } from '../../../content/siteContent';
import styles from './Menu.module.css';

/** Card image intrinsic size (all three supplied WebPs are 900×660). */
const IMAGE_WIDTH = 900;
const IMAGE_HEIGHT = 660;

// Both digit options are set on purpose: INR defaults to 2 minimum fraction
// digits, and Safari throws a RangeError if only the maximum is lowered
// (Chrome and Firefox silently adjust), which blanked the whole page there.
const priceFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** One dish in the "Made to savour" grid. */
export default function MenuCard({
  name, description, priceFromInr, image, alt,
}) {
  return (
    <article className={styles.card}>
      {/* Below the fold: lazy-loaded so it never competes with the hero. */}
      <img
        className={styles.image}
        src={image}
        alt={alt}
        width={IMAGE_WIDTH}
        height={IMAGE_HEIGHT}
        loading="lazy"
        decoding="async"
      />
      <div className={styles.body}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.description}>{description}</p>
        <p className={styles.price}>
          {`${MENU.pricePrefix} ${priceFormatter.format(priceFromInr)}`}
        </p>
      </div>
    </article>
  );
}

MenuCard.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  priceFromInr: PropTypes.number.isRequired,
  image: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
};
