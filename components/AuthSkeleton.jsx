import styles from "./authSkeleton.module.css";

function AuthSkeleton() {
  return (
    <div className={styles.page} aria-hidden="true">
      <div className={styles.brandPanel}>
        <span className={`${styles.blockDark} ${styles.logo}`} />
        <span className={`${styles.blockDark} ${styles.heading}`} />
        <span className={`${styles.blockDark} ${styles.subtext}`} />

        <div className={styles.sessionPreview}>
          <span className={`${styles.blockDark} ${styles.sessionTime}`} />
          <span className={`${styles.blockDark} ${styles.sessionBar}`} />
          <span className={`${styles.blockDark} ${styles.sessionLabel}`} />
        </div>

        <div className={styles.dots}>
          <span className={`${styles.blockDark} ${styles.dotActive}`} />
          <span className={`${styles.blockDark} ${styles.dot}`} />
          <span className={`${styles.blockDark} ${styles.dot}`} />
        </div>
      </div>

      <div className={styles.formPanel}>
        <span className={`${styles.block} ${styles.mobileLogo}`} />

        <div className={styles.toggle}>
          <span className={`${styles.block} ${styles.toggleButton}`} />
          <span className={`${styles.block} ${styles.toggleButton}`} />
        </div>

        <span className={`${styles.block} ${styles.formTitle}`} />
        <span className={`${styles.block} ${styles.formSubtitle}`} />

        <div className={styles.form}>
          <div className={styles.field}>
            <span className={`${styles.block} ${styles.labelLine}`} />
            <span className={`${styles.block} ${styles.inputLine}`} />
          </div>

          <div className={styles.field}>
            <span className={`${styles.block} ${styles.labelLine}`} />
            <span className={`${styles.block} ${styles.inputLine}`} />
          </div>

          <span className={`${styles.block} ${styles.forgotLink}`} />
          <span className={`${styles.block} ${styles.primaryButton}`} />
        </div>

        <div className={styles.divider} />

        <div className={styles.googleButton}>
          <span className={`${styles.block} ${styles.googleIcon}`} />
          <span className={`${styles.block} ${styles.googleText}`} />
        </div>

        <div className={styles.switchTextWrap}>
          <span className={`${styles.block} ${styles.switchText}`} />
        </div>

        <span className={`${styles.block} ${styles.closeButton}`} />
      </div>
    </div>
  );
}

export default AuthSkeleton;
