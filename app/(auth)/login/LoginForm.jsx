"use client";

import styles from "@/components/auth.module.css";

function LoginForm({ onSwitchToSignup }) {
  
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <div>
      <h1 className={styles.formTitle}>Welcome back</h1>
      <p className={styles.formSubtitle}>Sign in to continue your focus journey.</p>

      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>
          Email
          <input type="email" placeholder="Enter your email" className={styles.input} required />
        </label>

        <label className={styles.label}>
          Password
          <input
            type="password"
            placeholder="Enter your password"
            className={styles.input}
            required
          />
        </label>

        <a href="#" className={styles.forgotLink}>
          Forgot password?
        </a>

        <button type="submit" className={styles.primaryButton}>
          Log in
        </button>
      </form>

      <div className={styles.divider}>
        <span>or</span>
      </div>

      <button type="button" className={styles.googleButton}>
        <span className={styles.googleIcon}>G</span>
        Continue with Google
      </button>

      <p className={styles.switchText}>
        Don&apos;t have an account?{" "}
        <button type="button" onClick={onSwitchToSignup} className={styles.switchLink}>
          Sign up
        </button>
      </p>
    </div>
  );
}

export default LoginForm;
