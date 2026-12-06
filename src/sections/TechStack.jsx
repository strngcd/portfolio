import SectionHeading from '../components/SectionHeading';
import { capabilities } from '../data/capabilities';
import section from './Section.module.css';
import styles from './TechStack.module.css';

export default function TechStack() {
  return (
    <section className={`${section.section} ${section.compact}`} id="stack" aria-labelledby="stack-title">
      <div className={`container grid ${styles.layout}`}>
        <SectionHeading id="stack-title" label="Tech stack" title="Tools behind the work" className={styles.heading} />

        <dl className={styles.list}>
          {capabilities.map((group) => (
            <div key={group.title} className={styles.row}>
              <dt className="eyebrow">{group.title}</dt>
              <dd>{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
