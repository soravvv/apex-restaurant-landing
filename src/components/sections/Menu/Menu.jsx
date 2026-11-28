import { MENU, SECTION_IDS } from '../../../content/siteContent';
import menuItems from '../../../data/menuItems.json';
import SectionHeading from '../../ui/SectionHeading/SectionHeading';
import MenuCard from './MenuCard';
import styles from './Menu.module.css';

/** "The Apex favourites": three dish cards rendered from menuItems.json. */
export default function Menu() {
  const headingId = `${SECTION_IDS.menu}-heading`;

  return (
    <section id={SECTION_IDS.menu} className={styles.section} aria-labelledby={headingId}>
      <SectionHeading eyebrow={MENU.eyebrow} title={MENU.heading} headingId={headingId} />
      <ul className={styles.grid}>
        {menuItems.map((item) => (
          <li key={item.id}>
            <MenuCard
              name={item.name}
              description={item.description}
              priceFromInr={item.price_from_inr}
              image={item.image}
              alt={item.alt}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
