"use client";

import { useState } from "react";
import styles from "./testimonials.module.css";
import "../app/global.css";

const stories = [
  {
    quote: "I used to start 10 tasks and finish none. Now I finish the important ones first.",
    name: "Alex Morgan",
    role: "Freelance Designer",
    stat1Label: "Focused this week",
    stat1Value: "4.2h",
    stat2Label: "Tasks completed",
    stat2Value: "87%",
  },
  {
    quote: "I stopped losing my afternoons to distractions. My study sessions actually add up now.",
    name: "Priya Nair",
    role: "Computer Science Student",
    stat1Label: "Study hours this week",
    stat1Value: "+12h",
    stat2Label: "Weekly goal",
    stat2Value: "92%",
  },
  {
    quote: "Deep work blocks changed how I code. I ship more without burning out.",
    name: "Daniel Osei",
    role: "Software Developer",
    stat1Label: "Tasks completed",
    stat1Value: "23",
    stat2Label: "Focused this week",
    stat2Value: "6.1h",
  },
  {
    quote: "Focus-flow keeps me honest about where my time actually goes.",
    name: "Maria Lopez",
    role: "Freelance Writer",
    stat1Label: "Weekly goal",
    stat1Value: "87%",
    stat2Label: "Projects on track",
    stat2Value: "5",
  },
];

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const story = stories[activeIndex];

  function goToPrevious() {
    setActiveIndex((current) => (current === 0 ? stories.length - 1 : current - 1));
  }

  function goToNext() {
    setActiveIndex((current) => (current === stories.length - 1 ? 0 : current + 1));
  }

  return (
    <section className={styles.section} id="testimonials">
      <div className="headings">
        <h2 className="Head">Different people. One better focus habit.</h2>
      </div>

      <div className={styles.card}>
        <p className={styles.quote}>&ldquo;{story.quote}&rdquo;</p>

        <div className={styles.divider} />

        <div className={styles.person}>
          <span className={styles.name}>{story.name}</span>
          <span className={styles.role}>{story.role}</span>
        </div>

        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.statValue}>{story.stat1Value}</span>
            <span className={styles.statLabel}>{story.stat1Label}</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>{story.stat2Value}</span>
            <span className={styles.statLabel}>{story.stat2Label}</span>
          </div>
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            onClick={goToPrevious}
            className={styles.arrowButton}
            aria-label="Previous story"
          >
            ←
          </button>

          <div className={styles.dots}>
            {stories.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={index === activeIndex ? styles.dotActive : styles.dot}
                aria-label={`Show ${item.name}'s story`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goToNext}
            className={styles.arrowButton}
            aria-label="Next story"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;