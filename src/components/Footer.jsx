import { contact, site } from '../config/site';
import { ArrowUp } from './Icons';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        {/* The page is prerendered at build time, so the year can differ from the visitor's clock. */}
        <p className={styles.copy} suppressHydrationWarning>
          © {year} {site.name}
        </p>

        <ul className={styles.links}>
          {contact.email && (
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
          )}
          {contact.github && (
            <li>
              <a href={contact.github} target="_blank" rel="noreferrer">
                GitHub<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          )}
          {contact.linkedin && (
            <li>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">
                LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          )}
          <li>
            <a href="#top" className={styles.top}>
              Back to top <ArrowUp size={14} />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
