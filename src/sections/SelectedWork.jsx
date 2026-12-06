import ProjectEntry from '../components/ProjectEntry';
import SectionHeading from '../components/SectionHeading';
import { ArrowUpRight } from '../components/Icons';
import { contact } from '../config/site';
import { projects } from '../data/projects';
import styles from './Section.module.css';

export default function SelectedWork() {
  return (
    <section className={styles.section} id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHeading id="work-title" label="Selected work" title="Software built for real workflows">
          What I built, the problem it solves for the business, and how it works under the hood.
        </SectionHeading>

        <div className={styles.stack}>
          {projects.map((project, index) => (
            <ProjectEntry key={project.slug} project={project} index={index} />
          ))}
        </div>

        {contact.github && (
          <p className={styles.footnote}>
            More of my code is on{' '}
            <a href={contact.github} className="text-link" target="_blank" rel="noreferrer">
              GitHub<span className="visually-hidden"> (opens in a new tab)</span>
              <ArrowUpRight size={14} />
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
