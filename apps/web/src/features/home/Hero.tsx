import { Sombrero } from '@/components/ui/Sombrero/Sombrero';
import { Fan } from './Fan';
import styles from './Home.module.css';

export function Hero() {
  return (
    <header className={styles.hero}>
      <Sombrero size={170} className={styles.logo} />
      <h1 className={`${styles.title} title-rye`}>El Presidente</h1>
      <p className={styles.tagline}>
        Le jeu du Président, à la mexicaine. <span className={styles.andale}>¡Ándale!</span>
      </p>
      <Fan />
    </header>
  );
}
