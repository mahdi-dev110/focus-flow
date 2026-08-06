import styles from "./logo.module.css";

function Logo() {
  return (
    <svg className={styles.mark} viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
      <circle
        className={styles.ring}
        cx="250"
        cy="250"
        r="134.6"
        strokeDasharray="768.90 76.82"
        transform="rotate(-27.5 250 250)"
      />
      <circle className={styles.dot} cx="345.1" cy="158.3" r="21.5" />
    </svg>
  );
}

export default Logo;