import styles from "./how-it-works.module.css";
import "@/app/global.css"
const steps = [
  {
    number: "01",
    title: "Plan Your Day",
    tagline: "Add your tasks and set your priorities.",
    desc: "Start by adding the tasks you want to complete and organize them based on importance.",
    visual: "priority",
  },
  {
    number: "02",
    title: "Start Focusing",
    tagline: "Work without distractions.",
    desc: "Choose a task, start a focus session, and give your full attention to the work that matters.",
    visual: "focus",
  },
  {
    number: "03",
    title: "Track Your Progress",
    tagline: "Build better habits every day.",
    desc: "Review your completed tasks and focus sessions to see your progress and stay motivated.",
    visual: "trend",
  },
];

function StepVisual({ type }) {
  if (type === "priority") {
    return (
      <svg className={styles.icon} viewBox="0 0 72 72" aria-hidden="true">
        <rect x="14" y="18" width="44" height="7" rx="3.5" className={styles.iconAccentFill} />
        <rect x="14" y="33" width="32" height="7" rx="3.5" className={styles.iconOutlineFill} />
        <rect x="14" y="48" width="20" height="7" rx="3.5" className={styles.iconOutlineFill} />
      </svg>
    );
  }

  if (type === "focus") {
    return (
      <svg className={styles.icon} viewBox="0 0 72 72" aria-hidden="true">
        <circle cx="36" cy="36" r="26" className={styles.iconRing} />
        <circle cx="36" cy="36" r="16" className={styles.iconRing} />
        <circle cx="36" cy="36" r="5" className={styles.iconDot} />
      </svg>
    );
  }

  return (
    <svg className={styles.icon} viewBox="0 0 72 72" aria-hidden="true">
      <path
        d="M12 50 L27 38 L40 45 L60 20"
        className={styles.iconPath}
        fill="none"
      />
      <circle cx="12" cy="50" r="3.5" className={styles.iconOutlineDot} />
      <circle cx="27" cy="38" r="3.5" className={styles.iconOutlineDot} />
      <circle cx="40" cy="45" r="3.5" className={styles.iconOutlineDot} />
      <circle cx="60" cy="20" r="4.5" className={styles.iconDot} />
    </svg>
  );
}

function HowItWorks() {
  return (
    <section className={styles.section} id="how-it-works">
      <div className="headings">
        <h2 className="Head">How FocusFlow works</h2>
        <p className="parahead">Turn your goals into progress in three simple steps.</p>
      </div>

      <div className={styles.stepsWrap}>
        <div className={styles.line} aria-hidden="true" />
        <ol className={styles.steps}>
          {steps.map((step) => (
            <li className={styles.step} key={step.number}>
              <span className={styles.badge}>{step.number}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepTagline}>{step.tagline}</p>
              <p className={styles.stepDesc}>{step.desc}</p>
              <div className={styles.stepVisual}>
                <StepVisual type={step.visual} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowItWorks;