import Link from "next/link";
import styles from "./pricing.module.css";
import "../app/global.css";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/ month",
    description: "For users who want to build better habits.",
    features: [
      "Up to 20 tasks",
      "Basic focus timer",
      "Daily task tracking",
      "Basic progress statistics",
    ],
    buttonText: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "/ month",
    description: "For people who want to take their productivity seriously.",
    features: [
      "Unlimited tasks",
      "Advanced focus sessions",
      "Detailed productivity analytics",
      "Custom focus goals",
      "Productivity history",
    ],
    buttonText: "Start Free Trial",
    popular: true,
  },
  {
    name: "Team",
    price: "$19",
    period: "/ user / month",
    description: "For small teams working together.",
    features: [
      "Everything in Pro",
      "Shared workspaces",
      "Team task management",
      "Team productivity insights",
      "Priority support",
    ],
    buttonText: "Get Started",
    popular: false,
  },
];

function PricingCard({ plan }) {
  const cardClass = plan.popular
    ? `${styles.card} ${styles.popularCard}`
    : styles.card;

  const buttonClass = plan.popular
    ? styles.primaryButton
    : styles.secondaryButton;

  return (
    <div className={cardClass}>
      {plan.popular && <span className={styles.badge}>Most Popular</span>}

      <h3 className={styles.planName}>
        {plan.name} {plan.popular && "⭐"}
      </h3>

      <div className={styles.priceRow}>
        <span className={styles.price}>{plan.price}</span>
        <span className={styles.period}>{plan.period}</span>
      </div>

      <p className={styles.description}>{plan.description}</p>

      <ul className={styles.featureList}>
        {plan.features.map((feature) => (
          <li key={feature} className={styles.featureItem}>
            {feature}
          </li>
        ))}
      </ul>

      <Link href="/login" className={buttonClass}>
        {plan.buttonText}
      </Link>
    </div>
  );
}

function Pricing() {
  return (
    <section className={styles.section} id="pricing">
      <div className="headings">
        <h2 className="Head">Simple pricing for every workflow</h2>
        <p className="parahead">
          Start for free and upgrade when you need more powerful productivity tools.
        </p>
      </div>

      <div className={styles.grid}>
        {plans.map((plan) => (
          <PricingCard key={plan.name} plan={plan} />
        ))}
      </div>
    </section>
  );
}

export default Pricing;
