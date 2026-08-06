"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import styles from "./statistics.module.css";
import "../app/global.css";

const stats = [
  { value: 10, decimals: 0, suffix: "K+", label: "Active Users" },
  { value: 500, decimals: 0, suffix: "K+", label: "Tasks Completed" },
  { value: 95, decimals: 0, suffix: "%", label: "User Satisfaction" },
  { value: 2.5, decimals: 1, suffix: "M+", label: "Focus Hours" },
];

function StatItem({ value, decimals, suffix, label, active }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const durationMs = 1400;
    let startTime = null;
    let frameId;

    function tick(timestamp) {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / durationMs, 1);

      const eased = 1 - Math.pow(1 - progress, 3);

      setDisplayValue(value * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    }

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [active, value]);

  return (
    <div className={styles.stat}>
      <span className={styles.statNumber}>
        {displayValue.toFixed(decimals)}
        {suffix}
      </span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

function Statistics() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.section} ref={sectionRef}>
      <div className="headings">
        <h2 className="Head">Small habits. Big results.</h2>
        <p className="parahead">
          See how FocusFlow helps people stay organized and make meaningful progress every day.
        </p>
      </div>

      <div className={styles.statsRow}>
        {stats.map((stat, index) => (
          <Fragment key={stat.label}>
            <StatItem {...stat} active={active} />
            {index < stats.length - 1 && <span className={styles.divider} aria-hidden="true" />}
          </Fragment>
        ))}
      </div>
    </section>
  );
}

export default Statistics;