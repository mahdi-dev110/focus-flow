import styles from "./features.module.css";

const tasks = [
    { label: "Draft investor update", done: true, level: "low" },
    { label: "Review design handoff", done: false, level: "medium" },
    { label: "Ship onboarding fix", done: false, level: "high" },
];

const week = [
    { day: "Mon", value: 30 },
    { day: "Tue", value: 42 },
    { day: "Wed", value: 38 },
    { day: "Thu", value: 55 },
    { day: "Fri", value: 60 },
    { day: "Sat", value: 48 },
    { day: "Sun", value: 82 },
];

function Features() {
    return (
        <section className="features" id="features">
            <div className="headings">
                <h2 className="Head">Everything you need to stay focused</h2>
                <p className="parahead">
                    Simple tools to help you plan your work, eliminate distractions, and make consistent progress.
                </p>
            </div>

            <div className={`cards ${styles.grid}`}>
                {/* Card 1 — Smart Task Management */}
                <article className={styles.card}>
                    <div className={styles.cardBody}>
                        <h3 className={styles.cardTitle}>Smart Task Management</h3>
                        <p className={styles.cardTagline}>Plan your day with clarity.</p>
                        <p className={styles.cardDesc}>
                            Create tasks, organize them by priority, and always know what needs to be done next.
                        </p>
                    </div>

                    <div className={styles.visual}>
                        <div className={styles.taskList}>
                            {tasks.map((task) => (
                                <div className={styles.taskRow} key={task.label}>
                                    <span className={styles.checkbox} data-checked={task.done}>
                                        {task.done && (
                                            <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
                                                <path
                                                    d="M2 6l2.5 2.5L10 3"
                                                    stroke="currentColor"
                                                    strokeWidth="1.6"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        )}
                                    </span>
                                    <span className={styles.taskText} data-done={task.done}>
                                        {task.label}
                                    </span>
                                    <span className={styles.priorityTag} data-level={task.level}>
                                        {task.level}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </article>

                {/* Card 2 — Focus Sessions */}
                <article className={styles.card}>
                    <div className={styles.cardBody}>
                        <h3 className={styles.cardTitle}>Focus Sessions</h3>
                        <p className={styles.cardTagline}>Work deeply without distractions.</p>
                        <p className={styles.cardDesc}>
                            Use customizable focus sessions to stay concentrated and build a productive work rhythm.
                        </p>
                    </div>

                    <div className={styles.visual}>
                        <div className={styles.timerVisual}>
                            <div className={styles.ring}>
                                <svg className={styles.ringSvg} viewBox="0 0 120 120" aria-hidden="true">
                                    <circle className={styles.ringTrack} cx="60" cy="60" r="52" />
                                    <circle
                                        className={styles.ringProgress}
                                        cx="60"
                                        cy="60"
                                        r="52"
                                        strokeDasharray="327"
                                        strokeDashoffset="90"
                                    />
                                </svg>
                                <div className={styles.timerReadout}>25:00</div>
                            </div>
                            <button type="button" className={styles.startBtn}>
                                Start
                            </button>
                        </div>
                    </div>
                </article>

                {/* Card 3 — Progress Tracking */}
                <article className={styles.card}>
                    <div className={styles.cardBody}>
                        <h3 className={styles.cardTitle}>Progress Tracking</h3>
                        <p className={styles.cardTagline}>See your progress over time.</p>
                        <p className={styles.cardDesc}>
                            Track completed tasks, focus hours, and daily productivity to understand your habits.
                        </p>
                    </div>

                    <div className={styles.visual}>
                        <div className={styles.chart}>
                            <div className={styles.bars}>
                                {week.map((d, i) => (
                                    <div
                                        key={d.day}
                                        className={styles.bar}
                                        data-current={i === week.length - 1}
                                        style={{ height: `${d.value}%` }}
                                    />
                                ))}
                            </div>
                            <div className={styles.axis}>
                                {week.map((d) => (
                                    <span key={d.day}>{d.day}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    );
}

export default Features;