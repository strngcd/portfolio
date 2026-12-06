import { Link, useParams } from 'react-router-dom';
import Gallery from '../components/Gallery';
import { ArrowLeft, ArrowRight, ArrowUpRight } from '../components/Icons';
import Placeholder from '../components/Placeholder';
import Screenshot from '../components/Screenshot';
import SectionHeading from '../components/SectionHeading';
import TechList from '../components/TechList';
import { getRouteMeta } from '../config/routes';
import { getProject, projects } from '../data/projects';
import { useActiveSection } from '../hooks/useActiveSection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import NotFoundPage from './NotFoundPage';
import styles from './CaseStudyPage.module.css';

// A numbered section of the technical part. Sections without content are
// skipped by the caller, so the page only shows what has been verified.
function Block({ id, number, title, wide = false, children }) {
  return (
    <section id={id} className={`${styles.block} ${wide ? styles.wide : ''}`} aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`} className={styles.blockTitle}>
        <span className={styles.blockNumber}>{number}</span>
        {title}
      </h3>
      <div className={styles.blockBody}>{children}</div>
    </section>
  );
}

function BulletList({ items }) {
  return (
    <ul className={styles.bullets}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Notes({ items }) {
  return (
    <div className={styles.notes}>
      {items.map((item) => (
        <div key={item.title} className={styles.note}>
          <h4 className={styles.noteTitle}>{item.title}</h4>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

function ExternalLink({ href, children, primary = false }) {
  return (
    <a href={href} className={primary ? 'button button-primary' : 'button'} target="_blank" rel="noreferrer">
      {children}
      <span className="visually-hidden"> (opens in a new tab)</span>
      <ArrowUpRight size={16} />
    </a>
  );
}

function SectionNav({ blocks }) {
  const activeId = useActiveSection(blocks.map((block) => block.id));
  return (
    <nav className={styles.toc} aria-labelledby="toc-title">
      <p id="toc-title" className={`eyebrow ${styles.tocTitle}`}>
        On this page
      </p>
      <ol className={styles.tocList}>
        {blocks.map((block) => (
          <li key={block.id}>
            <a
              href={`#${block.id}`}
              className={styles.tocLink}
              aria-current={activeId === block.id ? 'true' : undefined}
            >
              {block.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function CaseStudy({ project }) {
  const study = project.caseStudy;
  const index = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects.slice(index + 1).find((p) => p.caseStudy);

  useDocumentMeta(getRouteMeta(`/work/${project.slug}`));

  const glance = [
    { label: 'Problem', value: study.glance?.problem },
    { label: 'Solution', value: study.glance?.solution },
    { label: 'Who uses it', value: study.glance?.users },
    { label: 'Status', value: study.glance?.status, todo: 'TODO: deployment status' },
    { label: 'My role', value: study.glance?.role },
  ].filter((row) => row.value || row.todo);

  const blocks = [
    { id: 'overview', title: 'Overview', content: study.overview && <p>{study.overview}</p> },
    { id: 'problem', title: 'The problem', content: study.problem && <p>{study.problem}</p> },
    { id: 'users', title: 'Who it’s for', content: study.users?.length > 0 && <BulletList items={study.users} /> },
    { id: 'features', title: 'Key features', content: study.features?.length > 0 && <BulletList items={study.features} /> },
    {
      id: 'stack',
      title: 'Technical stack',
      content: study.stack?.length > 0 && (
        <dl className={styles.stack}>
          {study.stack.map((group) => (
            <div key={group.label} className={styles.stackRow}>
              <dt className="eyebrow">{group.label}</dt>
              <dd>
                <TechList items={group.items} label={`${group.label} technologies`} />
              </dd>
            </div>
          ))}
        </dl>
      ),
    },
    { id: 'decisions', title: 'Architecture and decisions', content: study.decisions?.length > 0 && <Notes items={study.decisions} /> },
    { id: 'challenges', title: 'Challenges and trade-offs', content: study.challenges?.length > 0 && <Notes items={study.challenges} /> },
    { id: 'quality', title: 'Testing, security, and reliability', content: study.quality?.length > 0 && <BulletList items={study.quality} /> },
    { id: 'screens', title: 'Screens', wide: true, content: study.gallery?.length > 0 && <Gallery images={study.gallery} /> },
    { id: 'lessons', title: 'What I learned', content: study.lessons?.length > 0 && <BulletList items={study.lessons} /> },
    { id: 'planned', title: 'Planned improvements', content: study.planned?.length > 0 && <BulletList items={study.planned} /> },
  ].filter((block) => block.content);

  return (
    <article className={styles.page} aria-labelledby="case-title">
      <header className={`container ${styles.header}`}>
        <Link to={{ pathname: '/', hash: '#work' }} className={styles.back}>
          <ArrowLeft size={16} /> All work
        </Link>

        <div className={`grid ${styles.intro}`}>
          <div className={styles.titleBlock}>
            <p className="eyebrow">Case study · {project.tagline}</p>
            <h1 id="case-title" className={styles.title}>
              {project.name}
            </h1>
            <p className={styles.lede}>{project.summary}</p>
            {project.deployment && <p className={styles.deployment}>{project.deployment}</p>}
            <TechList items={project.tech} label={`Technologies used in ${project.name}`} />

            {(project.videoUrl || project.demoUrl) && (
              <div className={styles.media}>
                {project.videoUrl && (
                  <ExternalLink href={project.videoUrl} primary>
                    Watch 2-min walkthrough
                  </ExternalLink>
                )}
                {project.demoUrl && (
                  <ExternalLink href={project.demoUrl} primary={!project.videoUrl}>
                    Try the demo
                  </ExternalLink>
                )}
              </div>
            )}
          </div>

          <section className={styles.glance} aria-labelledby="glance-title">
            <h2 id="glance-title" className={`eyebrow ${styles.glanceTitle}`}>
              At a glance
            </h2>
            <dl className={styles.glanceList}>
              {glance.map((row) => (
                <div key={row.label} className={styles.glanceRow}>
                  <dt>{row.label}</dt>
                  <dd>{row.value || <Placeholder>{row.todo}</Placeholder>}</dd>
                </div>
              ))}
              {project.repoUrl && (
                <div className={styles.glanceRow}>
                  <dt>Code</dt>
                  <dd>
                    <a href={project.repoUrl} className="text-link" target="_blank" rel="noreferrer">
                      Source on GitHub<span className="visually-hidden"> (opens in a new tab)</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </section>
        </div>
      </header>

      <div className={`container ${styles.hero}`}>
        <Screenshot image={project.image} loading="eager" />
      </div>

      {study.business?.length > 0 && (
        <section className={`container ${styles.business}`} aria-labelledby="business-title">
          <div className="grid">
            <SectionHeading
              id="business-title"
              label="For the business"
              title="What it means for the business"
              className={styles.businessHeading}
            />
            <ul className={styles.businessList}>
              {study.business.map((point) => (
                <li key={point.title} className={styles.businessItem}>
                  <h3 className={styles.businessPoint}>{point.title}</h3>
                  <p>{point.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={`container ${styles.technical}`} aria-labelledby="technical-title">
        <SectionHeading
          id="technical-title"
          label="Technical detail"
          title="How it’s built"
          className={styles.technicalHeading}
        >
          The architecture, the decisions behind it, and how it is tested.
        </SectionHeading>

        <div className={`grid ${styles.technicalLayout}`}>
          <SectionNav blocks={blocks} />
          <div className={styles.content}>
            {blocks.map((block, i) => (
              <Block
                key={block.id}
                id={block.id}
                number={String(i + 1).padStart(2, '0')}
                title={block.title}
                wide={block.wide}
              >
                {block.content}
              </Block>
            ))}
          </div>
        </div>
      </section>

      <footer className={`container ${styles.end}`}>
        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>Need a system like this for your business?</h2>
          <Link to={{ pathname: '/', hash: '#contact' }} className="button button-primary">
            Start a project <ArrowRight size={16} />
          </Link>
        </div>
        <p className={styles.next}>
          {nextProject ? (
            <Link to={`/work/${nextProject.slug}`} className="text-link">
              Next: {nextProject.name} <ArrowRight size={16} />
            </Link>
          ) : (
            <Link to={{ pathname: '/', hash: '#work' }} className="text-link">
              <ArrowLeft size={16} /> Back to all work
            </Link>
          )}
        </p>
      </footer>
    </article>
  );
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project?.caseStudy) return <NotFoundPage />;
  return <CaseStudy project={project} />;
}
