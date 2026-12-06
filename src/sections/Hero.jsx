import { Link } from 'react-router-dom';
import { ArrowRight } from '../components/Icons';
import { availability, site } from '../config/site';
import portrait from '../assets/portrait.webp';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container grid ${styles.layout}`}>
        <div className={styles.intro}>
          <p className={`eyebrow ${styles.eyebrow}`}>
            {site.role} · {site.country} · Working remotely worldwide
          </p>

          <h1 id="hero-title" className={styles.title}>
            I build custom business systems that keep your{' '}
            <span className={styles.highlight}>operations accurate.</span>
          </h1>

          <p className={styles.lede}>
            Inventory, sales, multi-branch management, and internal tools for growing businesses, with
            secure backends and tested code. Currently available for new projects.
          </p>

          <div className={styles.actions}>
            <Link to={{ pathname: '/', hash: '#contact' }} className="button button-primary">
              Start a project <ArrowRight size={16} />
            </Link>
            <Link to={{ pathname: '/', hash: '#work' }} className="button">
              See my work
            </Link>
          </div>
        </div>

        <figure className={styles.portrait}>
          <img
            src={portrait}
            width="720"
            height="864"
            alt={`Portrait of ${site.name}`}
            fetchPriority="high"
            decoding="async"
          />
        </figure>

        <dl className={styles.facts}>
          <div>
            <dt className="eyebrow">Availability</dt>
            <dd>
              <span className={styles.dot} aria-hidden="true" />
              {availability.status}
            </dd>
          </div>
          <div>
            <dt className="eyebrow">Based in</dt>
            <dd>{availability.base}</dd>
          </div>
          <div>
            <dt className="eyebrow">Specialty</dt>
            <dd>{availability.specialty}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
