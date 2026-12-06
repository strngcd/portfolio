import { Link } from 'react-router-dom';
import NumberedList from '../components/NumberedList';
import SectionHeading from '../components/SectionHeading';
import { ArrowRight } from '../components/Icons';
import { services } from '../data/services';
import section from './Section.module.css';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section className={section.section} id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading id="services-title" label="Services" title="What I can build for you">
          Software for the work your business does every day, built so the numbers can be trusted.
        </SectionHeading>

        <NumberedList
          items={services.map((service) => ({
            key: service.title,
            title: service.title,
            body: (
              <>
                <p className={styles.outcome}>{service.outcome}</p>
                <ul className={styles.deliverables} aria-label={`Examples: ${service.title}`}>
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            ),
          }))}
        />

        <p className={styles.prompt}>
          <Link to={{ pathname: '/', hash: '#contact' }} className="text-link">
            Not sure what you need? Describe the problem and I’ll suggest an approach
            <ArrowRight size={16} />
          </Link>
        </p>
      </div>
    </section>
  );
}
