import styles from './SectionHeading.module.css';

export default function SectionHeading({ id, label, title, children, className = '' }) {
  return (
    <div className={`${styles.heading} ${className}`}>
      <p className={`eyebrow ${styles.label}`}>{label}</p>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {children && <p className={styles.intro}>{children}</p>}
    </div>
  );
}
