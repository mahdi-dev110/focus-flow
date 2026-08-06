"use client";

import { useState } from "react";
import styles from "./faq.module.css";
import "../app/global.css";

const faqs = [
  {
    question: "How does the focus timer work?",
    answer:
      "Pick a task, start a session, and a countdown keeps you focused until time's up. You can pause, extend, or end a session early anytime.",
  },
  {
    question: "Can I use FocusFlow for studying?",
    answer:
      "Absolutely. Create study tasks, start focused sessions, and track your progress over time.",
  },
  {
    question: "Is my data private?",
    answer:
      "Yes. Your tasks and focus history stay private to your account and are never shared or sold.",
  },
  {
    question: "What if I lose focus halfway through a session?",
    answer:
      "Just pause it. Your progress is saved, so you can pick up right where you left off whenever you're ready.",
  },
  {
    question: "Do I need to follow the Pomodoro technique?",
    answer:
      "No. Session lengths are fully customizable, so you can use Pomodoro, deep work blocks, or whatever rhythm works for you.",
  },
  {
    question: "What happens when I miss a daily goal?",
    answer:
      "Nothing bad. FocusFlow just picks up the next day, no streaks reset in shame, just a fresh start.",
  },
  {
    question: "Can I use FocusFlow without paying?",
    answer:
      "Yes. The Free plan includes the core features for as long as you want, no credit card needed.",
  },
];

const popularQuestions = [
  "How does the focus timer work?",
  "Can I use FocusFlow for studying?",
  "Is my data private?",
];

function Faq() {
  const [searchText, setSearchText] = useState("");
  const [selectedFaq, setSelectedFaq] = useState(null);

  const visibleFaqs =
    searchText.trim() === ""
      ? faqs.filter((item) => popularQuestions.includes(item.question))
      : faqs.filter((item) =>
          item.question.toLowerCase().includes(searchText.toLowerCase())
        );

  function handleSelect(faq) {
    setSelectedFaq(faq);
  }

  return (
    <section className={styles.section} id="faq">
      <div className="headings">
        <h2 className="Head">Still wondering something?</h2>
        <p className="parahead">Ask about FocusFlow.</p>
      </div>

      <div className={styles.wrapper}>
        <div className={styles.searchBox}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Type your question..."
            className={styles.searchInput}
          />
        </div>

        <div className={styles.questionList}>
          {visibleFaqs.length === 0 && (
            <p className={styles.noResults}>No matching questions found.</p>
          )}

          {visibleFaqs.map((faq) => {
            const isActive = selectedFaq && selectedFaq.question === faq.question;

            return (
              <button
                key={faq.question}
                type="button"
                onClick={() => handleSelect(faq)}
                className={isActive ? styles.questionButtonActive : styles.questionButton}
              >
                {faq.question}
              </button>
            );
          })}
        </div>

        {selectedFaq && (
          <div className={styles.conversation}>
            <div className={styles.bubbleRow}>
              <span className={styles.bubbleLabel}>You</span>
              <div className={styles.userBubble}>{selectedFaq.question}</div>
            </div>

            <div className={styles.bubbleRow}>
              <span className={styles.bubbleLabel}>FocusFlow</span>
              <div className={styles.answerBubble}>{selectedFaq.answer}</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Faq;