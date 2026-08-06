"use client";

import { useState } from "react";
import LoginForm from "../app/(auth)/login/LoginForm";
import SignupForm from "../app/(auth)/login/SignupForm";
import styles from "./auth.module.css";
import Link from "next/link";

function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className={styles.page}>
      <div className={styles.brandPanel}>
        <span className={styles.logo}>Focus-flow</span>

        <p className={styles.brandHeading}>
          {isLogin ? "Welcome back." : "Start your focus journey."}
        </p>
        <p className={styles.brandSubtext}>
          {isLogin ? "Your focus is waiting." : "Small sessions. Meaningful progress."}
        </p>

        <div className={styles.sessionPreview}>
          <span className={styles.sessionTime}>25:00</span>
          <div className={styles.sessionBar} />
          <span className={styles.sessionLabel}>Today&apos;s focus session</span>
        </div>

        <div className={styles.dots}>
          <span className={styles.dotActive} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
      </div>

      <div className={styles.formPanel}>
        <span className={styles.mobileLogo}>Focus-flow</span>

        <div className={styles.toggle}>
          <button
            type="button"
            onClick={() => setIsLogin(true)}
            className={isLogin ? styles.toggleButtonActive : styles.toggleButton}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setIsLogin(false)}
            className={!isLogin ? styles.toggleButtonActive : styles.toggleButton}
          >
            Sign up
          </button>
        </div>

        <div key={isLogin ? "login" : "signup"} className={styles.formWrapper}>
          {isLogin ? (
            <LoginForm onSwitchToSignup={() => setIsLogin(false)} />
          ) : (
            <SignupForm onSwitchToLogin={() => setIsLogin(true)} />
          )}
        </div>
      <Link href="/" className={styles.close}>
        <div></div>
        <div></div>
      </Link>
      </div>
    </div>
  );
}

export default AuthPage;
