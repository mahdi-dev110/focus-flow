import FocusTimer from "./FocusTimer";
import styles from "./cta.module.css";

function CTA() {
  return (
    <section className={styles.section} id="cta">
      <div className={styles.backgroundGlow} aria-hidden="true" />

      <h2 className={styles.heading}>Ready to focus?</h2>
      <p className={styles.subtitle}>One focused session can change your entire day.</p>

      <FocusTimer />

      <small className={styles.note}>No credit card required · Start for free</small>
    </section>
  );
}

export default CTA;
