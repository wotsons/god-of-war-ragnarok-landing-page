import styles from "./HeroAtmosphere.module.css";

/**
 * Drifting fog and falling snow over the hero, in CSS only. It runs for as long
 * as the page is open, so it can be paused (WCAG 2.2.2); the native checkbox is
 * read by `:has()`, with no JavaScript. Absent under reduced motion.
 */
export function HeroAtmosphere() {
  return (
    <div className={styles.atmosphere}>
      <div aria-hidden="true" className={styles.sky}>
        <div data-atmosphere className={styles.fog} />
        <div data-atmosphere className={styles.farSnow} />
        <div data-atmosphere className={styles.nearSnow} />
      </div>
      <label className={styles.pause}>
        <input type="checkbox" />
        Pausar atmosfera
      </label>
    </div>
  );
}
