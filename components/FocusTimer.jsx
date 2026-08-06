"use client";

import { useEffect, useState } from "react";
import styles from "./focusTimer.module.css";

const SESSION_SECONDS = 25 * 60;

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

function FocusTimer() {
  const [status, setStatus] = useState("idle");
  const [taskName, setTaskName] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(SESSION_SECONDS);

  useEffect(() => {
    if (status !== "running") return;

    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalId);
          setStatus("completed");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [status]);

  function handleStart() {
    setStatus("running");
  }

  function handlePause() {
    setStatus("paused");
  }

  function handleResume() {
    setStatus("running");
  }

  function handleReset() {
    setStatus("idle");
    setSecondsLeft(SESSION_SECONDS);
    setTaskName("");
  }

  function handleStartAnother() {
    setStatus("idle");
    setSecondsLeft(SESSION_SECONDS);
    setTaskName("");
  }

  function handleInputKeyDown(event) {
    if (event.key === "Enter") {
      handleStart();
    }
  }

  if (status === "completed") {
    return (
      <div className={styles.card}>
        <p className={styles.completeLabel}>Session complete</p>
        <p className={styles.completeTime}>✓ {formatTime(SESSION_SECONDS)}</p>
        <p className={styles.completeText}>You completed a focus session.</p>
        <span className={styles.completeBadge}>+1 Focus Session</span>
        <button type="button" onClick={handleStartAnother} className={styles.primaryButton}>
          Start Another
        </button>
      </div>
    );
  }

  if (status === "running" || status === "paused") {
    return (
      <div className={styles.card}>
        <p className={styles.taskName}>{taskName || "Untitled focus session"}</p>
        <p className={styles.timeDisplay}>{formatTime(secondsLeft)}</p>
        <p className={styles.statusLabel}>
          <span className={styles.statusDot} data-paused={status === "paused"} />
          {status === "running" ? "Focusing" : "Paused"}
        </p>
        <div className={styles.buttonRow}>
          {status === "running" ? (
            <button type="button" onClick={handlePause} className={styles.secondaryButton}>
              Pause
            </button>
          ) : (
            <button type="button" onClick={handleResume} className={styles.secondaryButton}>
              Resume
            </button>
          )}
          <button type="button" onClick={handleReset} className={styles.secondaryButton}>
            Reset
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <p className={styles.prompt}>What will you focus on?</p>
      <input
        type="text"
        value={taskName}
        onChange={(event) => setTaskName(event.target.value)}
        onKeyDown={handleInputKeyDown}
        placeholder="Finish today's project"
        className={styles.taskInput}
      />
      <p className={styles.timeDisplay}>{formatTime(SESSION_SECONDS)}</p>
      <button type="button" onClick={handleStart} className={styles.primaryButton}>
        Start Focusing →
      </button>
    </div>
  );
}

export default FocusTimer;
