import SectionHeading from '../components/SectionHeading';
import { testimonials as allTestimonials } from '../data/testimonials';
import section from './Section.module.css';
import styles from './Testimonials.module.css';

// Hidden entirely until src/data/testimonials.js has at least one entry.
export default function Testimonials({ items = allTestimonials }) {
  if (items.length === 0) return null;

  return (
    <section className={section.section} id="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHeading id="testimonials-title" label="Testimonials" title="What clients say" />

        <ul className={styles.list}>
          {items.map((item) => (
            <li key={`${item.name}-${item.company}`} className={`grid ${styles.item}`}>
              <figure className={styles.figure}>
                <blockquote className={styles.quote}>
                  <p>“{item.quote}”</p>
                </blockquote>
                <figcaption className={styles.source}>
                  <span className={styles.name}>{item.name}</span>
                  <span className={styles.role}>
                    {[item.role, item.company].filter(Boolean).join(', ')}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
