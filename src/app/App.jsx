import Footer from '../components/layout/Footer/Footer';
import Header from '../components/layout/Header/Header';
import Hero from '../components/sections/Hero/Hero';
import Menu from '../components/sections/Menu/Menu';
import RegistrationForm from '../components/sections/RegistrationForm/RegistrationForm';
import { SECTION_IDS } from '../content/siteContent';
import styles from './App.module.css';

/** Page outline: global layout shell (Header + Footer) around the sections. */
export default function App() {
  return (
    <>
      <a className={styles.skipLink} href={`#${SECTION_IDS.main}`}>
        Skip to main content
      </a>
      <Header />
      {/* tabIndex -1 lets the skip link move keyboard focus here. */}
      <main id={SECTION_IDS.main} className={styles.main} tabIndex={-1}>
        <Hero />
        <Menu />
        <RegistrationForm />
      </main>
      <Footer />
    </>
  );
}
