import styles from "./HeroAtmosphere.module.css";

/**
 * Drifting fog and falling snow over the hero, in CSS only. Absent under
 * reduced motion. There is no pause control, a known exception to WCAG 2.2.2
 * (docs/adr/0002-motion.md).
 */
export function HeroAtmosphere() {
  return (
    <div aria-hidden="true" className={styles.sky}>
      <div data-atmosphere className={styles.fog} />
      <div data-atmosphere className={styles.farSnow} />
      <div data-atmosphere className={styles.nearSnow} />
    </div>
  );
}
