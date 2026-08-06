"use client";

import styles from "@/components/auth.module.css";

function SignupForm({ onSwitchToLogin }) {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <div>
      <h1 className={styles.formTitle}>Create your account</h1>
      <p className={styles.formSubtitle}>Start building better focus habits today.</p>

      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>
          Name
          <input type="text" placeholder="Your name" className={styles.input} required />
        </label>

        <label className={styles.label}>
          Email
          <input type="email" placeholder="Enter your email" className={styles.input} required />
        </label>

        <label className={styles.label}>
          Password
          <input
            type="password"
            placeholder="Create a password"
            className={styles.input}
            required
          />
        </label>

        <button type="submit" className={styles.primaryButton}>
          Create account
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
        Already have an account?{" "}
        <button type="button" onClick={onSwitchToLogin} className={styles.switchLink}>
          Log in
        </button>
      </p>
    </div>
  );
}

export default SignupForm;
