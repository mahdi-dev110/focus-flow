import Link from "next/link";
import styles from "./footer.module.css";

const productLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Focus Timer", href: "#cta" },
];

const exploreLinks = [
  { label: "About", href: "#" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#" },
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <span className={styles.logo}>Focus-flow</span>
          <p className={styles.tagline}>
            Plan better.
            <br />
            Focus deeper.
            <br />
            Finish what matters.
          </p>
        </div>

        <div className={styles.column}>
          <span className={styles.columnTitle}>Product</span>
          <ul className={styles.linkList}>
            {productLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.column}>
          <span className={styles.columnTitle}>Explore</span>
          <ul className={styles.linkList}>
            {exploreLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.socials}>
            <a
              href="https://github.com/mahdi-dev110"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialButton}
              aria-label="GitHub"
            >
              GH
            </a>
            <a
              href="https://www.linkedin.com/in/mahdi-dev110"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialButton}
              aria-label="LinkedIn"
            >
              in
            </a>
            <a
              href="https://www.instagram.com/mahdi.dev110"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialButton}
              aria-label="Instagram"
            >
              IG
            </a>
          </div>
        </div>
      </div>

      <div className={styles.status}>
        <span className={styles.statusDot} />
        All systems focused
      </div>

      <div className={styles.divider} />

      <div className={styles.bottom}>
        <span>© 2026 Focus-flow</span>
        <div className={styles.bottomLinks}>
          <Link href="/privacy" className={styles.link}>
            Privacy
          </Link>
          <Link href="/terms" className={styles.link}>
            Terms
          </Link>
          <a
            href="https://mahdi-porfolio.pages.dev"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            Made by Mahdi
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;