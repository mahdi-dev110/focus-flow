import styles from "./skeletonLoader.module.css";

function SkeletonLoader() {
  return (
    <div className={styles.overlay} aria-hidden="true">
      <div className={styles.navbarRow}>
        <div className={styles.navLeft}>
          <span className={`${styles.block} ${styles.logoDot}`} />
          <span className={`${styles.block} ${styles.logoText}`} />
        </div>

        <div className={styles.navRight}>
          <span className={`${styles.block} ${styles.navLink}`} />
          <span className={`${styles.block} ${styles.navLink}`} />
          <span className={`${styles.block} ${styles.navLink}`} />
          <span className={`${styles.block} ${styles.navToggle}`} />
          <span className={`${styles.block} ${styles.navButton}`} />
        </div>

        <span className={`${styles.block} ${styles.hamburgerBlock}`} />
      </div>

      <div className={styles.heroRow}>
        <div className={styles.heroLeft}>
          <span className={`${styles.block} ${styles.titleLineOne}`} />
          <span className={`${styles.block} ${styles.titleLineTwo}`} />
          <span className={`${styles.block} ${styles.subtitleLine}`} />
          <span className={`${styles.block} ${styles.subtitleLineShort}`} />

          <div className={styles.buttonRow}>
            <span className={`${styles.block} ${styles.buttonPill}`} />
            <span className={`${styles.block} ${styles.buttonPillOutline}`} />
          </div>
        </div>

        <div className={styles.heroRight}>
          <div className={styles.mockupCard}>
            <span className={`${styles.block} ${styles.mockupHeader}`} />
            <div className={styles.mockupStats}>
              <span className={`${styles.block} ${styles.statBlock}`} />
              <span className={`${styles.block} ${styles.statBlock}`} />
            </div>
            <span className={`${styles.block} ${styles.chartBlock}`} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkeletonLoader;
