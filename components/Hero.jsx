import Link from "next/link";
import styles from "./hero.module.css";
import "../app/global.css";

const weekPoints = [
    { x: 10, y: 58 },
    { x: 52, y: 44 },
    { x: 94, y: 50 },
    { x: 136, y: 32 },
    { x: 178, y: 20 },
    { x: 220, y: 10 },
];

const linePath = weekPoints.map((point, i) => `${i === 0 ? "M" : "L"}${point.x},${point.y}`).join(" ");

const areaPath = `${linePath} L220,80 L10,80 Z`;

function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.bgGrid} aria-hidden="true" />
            <div className={styles.bgGlow} aria-hidden="true" />

            <div className={styles.hexagons} aria-hidden="true">
                <span className={`${styles.hexagon} ${styles.hexagonOne}`} />
                <span className={`${styles.hexagon} ${styles.hexagonTwo}`} />
                <span className={`${styles.hexagon} ${styles.hexagonThree}`} />
            </div>

            <div className={styles["hero-content-left"]}>
                <h1 className={styles.heroTitle}>
                    Stay <span>focused</span>. Finish what matters.
                </h1>
                <p className={styles.heroSubtitle}>
                    Boost your productivity and stay focused with our powerful task management app.
                </p>
                <div className={styles.herolinks}>
                    <Link href="/login" className={styles["start-free-button"]}>Start-Free</Link>
                    <Link href="/login" className={styles["get-started-button"]}>Get Started</Link>
                </div>
            </div>
            <div className={styles["hero-content-right"]}>
                <div className={styles.mockup}>
                    <div className={styles.mockupHeader}>
                        <span className={styles.dot} />
                        <span className={styles.dot} />
                        <span className={styles.dot} />
                        <span className={styles.mockupLabel}>Focus-flow — Dashboard</span>
                    </div>

                    <div className={styles.mockupBody}>
                        <nav className={styles.sidebar}>
                            <span className={styles.navItem} data-active="true">Dashboard</span>
                            <span className={styles.navItem}>Tasks</span>
                            <span className={styles.navItem}>Focus</span>
                            <span className={styles.navItem}>Reports</span>
                        </nav>

                        <div className={styles.main}>
                            <div className={styles.statsRow}>
                                <div className={styles.statCard}>
                                    <span className={styles.statValue}>12</span>
                                    <span className={styles.statLabel}>Tasks completed today</span>
                                </div>
                                <div className={styles.statCard}>
                                    <span className={styles.statValue}>3h 20m</span>
                                    <span className={styles.statLabel}>Focused today</span>
                                </div>
                            </div>

                            <div className={styles.chartPanel}>
                                <span className={styles.chartLabel}>Focus time this week</span>
                                <svg
                                    className={styles.areaChart}
                                    viewBox="0 0 230 80"
                                    preserveAspectRatio="none"
                                    aria-hidden="true"
                                >
                                    <path d={areaPath} className={styles.areaFill} />
                                    <path d={linePath} className={styles.areaLine} fill="none" />

                                    {weekPoints.slice(0, -1).map((point) => (
                                        <circle key={point.x} cx={point.x} cy={point.y} r="3" className={styles.areaDot} />
                                    ))}

                                    <circle
                                        cx={weekPoints[weekPoints.length - 1].x}
                                        cy={weekPoints[weekPoints.length - 1].y}
                                        r="4"
                                        className={styles.areaDotActive}
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;