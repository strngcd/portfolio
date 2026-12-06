import ContactForm from '../components/ContactForm';
import ContactLinks from '../components/ContactLinks';
import SectionHeading from '../components/SectionHeading';
import { engagement } from '../config/site';
import section from './Section.module.css';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section className={`${section.section} ${styles.contact}`} id="contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading id="contact-title" label="Contact" title="Tell me what you need built.">
          Describe the problem in your own words. I’ll reply {engagement.responseTime} with questions
          or a suggested approach, and the first call is free.
        </SectionHeading>

        <div className={`grid ${styles.layout}`}>
          <div className={styles.form}>
            <ContactForm />
          </div>

          <aside className={styles.direct} aria-labelledby="direct-title">
            <h3 id="direct-title" className={`eyebrow ${styles.directTitle}`}>
              Or contact me directly
            </h3>
            <ContactLinks />
          </aside>
        </div>
      </div>
    </section>
  );
}
