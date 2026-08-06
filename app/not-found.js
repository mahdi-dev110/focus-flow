import Link from "next/link";
import styles from "@/components/notFound.module.css";
import "./global.css";

export const metadata = {
  title: "Page not found | Focus-flow",
};

export default function NotFound() {
  return (
    <main className={styles.wrapper}>
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.content}>
        <div className={styles.illustration} aria-hidden="true">
          <svg viewBox="0 0 240 240" fill="none" className={styles.svg}>
            <g className={styles.bracketOuter}>
              <path d="M28 66V40a12 12 0 0 1 12-12h26" className={styles.strokePrimary} />
              <path d="M212 66V40a12 12 0 0 1-12-12h-26" className={styles.strokePrimary} />
              <path d="M28 174v26a12 12 0 0 0 12 12h26" className={styles.strokePrimary} />
              <path d="M212 174v26a12 12 0 0 1-12 12h-26" className={styles.strokePrimary} />
            </g>

            <g className={styles.bracketInner}>
              <path d="M70 96V80a8 8 0 0 1 8-8h16" className={styles.strokeMuted} />
              <path d="M170 96V80a8 8 0 0 0-8-8h-16" className={styles.strokeMuted} />
              <path d="M70 144v16a8 8 0 0 0 8 8h16" className={styles.strokeMuted} />
              <path d="M170 144v16a8 8 0 0 1-8 8h-16" className={styles.strokeMuted} />
            </g>

            <circle cx="120" cy="120" r="5" className={styles.dot} />
          </svg>
        </div>

        <span className={styles.code}>404</span>
        <h1 className={styles.title}>This page lost its focus.</h1>
        <p className={styles.subtitle}>
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link href="/" className={styles.button}>
          Back to home
        </Link>
      </div>
    </main>
  );
}