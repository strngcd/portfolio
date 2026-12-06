import SectionHeading from '../components/SectionHeading';
import section from './Section.module.css';
import styles from './About.module.css';

export default function About() {
  return (
    <section className={section.section} id="about" aria-labelledby="about-title">
      <div className={`container grid ${styles.layout}`}>
        <SectionHeading
          id="about-title"
          label="About"
          title="Practical software, built carefully"
          className={styles.heading}
        />

        <div className={styles.prose}>
          <p>
            I’m Bilal, a software developer based in Addis Ababa. I like problems where the details
            matter: stock that has to add up, permissions that have to hold, and rules that have to
            be enforced the same way every time. Most of my work is on the backend, designing the
            data model, the API, and the checks that keep both honest.
          </p>
          <p>
            With clients, I keep communication clear: regular updates, a working version you can
            try as it grows, and code that you own outright. Alongside client work, I create
            machine-learning challenges for DataCurve’s Project Eris.
          </p>
        </div>
      </div>
    </section>
  );
}
