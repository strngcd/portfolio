import styles from './NumberedList.module.css';

// A numbered list laid out like a printed brochure: number and title on the
// left, the detail on the right, rows separated by thin rules. Used by
// "Services" and "How I work".
export default function NumberedList({ items }) {
  return (
    <ol className={styles.list}>
      {items.map((item, index) => (
        <li key={item.key ?? item.title} className={`grid ${styles.row}`}>
          <span className={styles.number} aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className={styles.title}>{item.title}</h3>
          <div className={styles.body}>{item.body}</div>
        </li>
      ))}
    </ol>
  );
}
