"use client";

import Link from "next/link";
import styles from "./errorState.module.css";

function Logomark() {
  return (
    <svg
      className={styles.logomark}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="14"
        cy="14"
        r="10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="50 13"
        transform="rotate(-38 14 14)"
      />
      <circle cx="23.2" cy="8.6" r="1.6" fill="currentColor" />
    </svg>
  );
}

function FlowBreakIllustration() {
  return (
    <svg
      className={styles.illustration}
      viewBox="0 0 320 180"
      fill="none"
      aria-hidden="true"
    >
      {/* incoming flow line */}
      <path
        className={styles.lineIn}
        d="M18 128 C 56 128, 70 74, 112 74"
        stroke="var(--errpg-muted)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* interruption ring */}
      <circle
        className={styles.ring}
        cx="160"
        cy="74"
        r="34"
        stroke="var(--errpg-accent)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="150 63"
        transform="rotate(52 160 74)"
      />

      {/* pulsing marker sitting in the gap */}
      <circle className={styles.pulseCore} cx="186.5" cy="47" r="4.5" fill="var(--errpg-accent)" />
      <circle className={styles.pulseRing} cx="186.5" cy="47" r="4.5" fill="none" stroke="var(--errpg-accent)" strokeWidth="1.5" />

      {/* outgoing, tentative flow line resuming after the break */}
      <path
        className={styles.lineOut}
        d="M194 88 C 224 108, 236 108, 268 100"
        stroke="var(--errpg-muted)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="1 9"
      />
    </svg>
  );
}

export default function ErrorState({ error, reset }) {
  const digest = error?.digest;

  return (
    <section className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Logomark />
          <span className={styles.wordmark}>Focus-flow</span>
        </div>

        <FlowBreakIllustration />

        <p className={styles.eyebrow}>Application error</p>
        <h1 className={styles.heading}>This session lost its flow.</h1>
        <p className={styles.body}>
          Something went wrong while loading this page. Nothing you were
          working on has been lost — try again, or head back home.
        </p>

        <div className={styles.actions}>
          <button type="button" onClick={() => reset()} className={styles.primaryButton}>
            Try again
          </button>
          <Link href="/" className={styles.secondaryButton}>
            Return home
          </Link>
        </div>

        {digest ? (
          <p className={styles.digest}>Reference ID: {digest}</p>
        ) : null}
      </div>
    </section>
  );
}
