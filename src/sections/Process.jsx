import NumberedList from '../components/NumberedList';
import Placeholder from '../components/Placeholder';
import SectionHeading from '../components/SectionHeading';
import { engagement, site } from '../config/site';
import { processSteps } from '../data/process';
import section from './Section.module.css';
import styles from './Process.module.css';

function stepBody(step) {
  if (step.id !== 'support') return <p>{step.body}</p>;
  if (engagement.supportDays) return <p>{engagement.supportDays} days of support after launch for fixes.</p>;
  return (
    <p>
      {step.body} <Placeholder>TODO: number of days</Placeholder>
    </p>
  );
}

export default function Process() {
  return (
    <section className={section.section} id="process" aria-labelledby="process-title">
      <div className="container">
        <SectionHeading id="process-title" label="How I work" title="From first call to launch">
          You always know what is being built, what it costs, and when you will see it.
        </SectionHeading>

        <NumberedList items={processSteps.map((step) => ({ key: step.title, title: step.title, body: stepBody(step) }))} />

        <dl className={`grid ${styles.engagement}`}>
          <dt className="eyebrow">Engagement</dt>
          <dd>
            <ul className={styles.terms}>
              <li>{engagement.models}</li>
              {(engagement.typicalProject || site.showPlaceholders) && (
                <li>
                  Typical project: {engagement.typicalProject || <Placeholder>TODO</Placeholder>}
                </li>
              )}
              <li>Response {engagement.responseTime}</li>
            </ul>
          </dd>
        </dl>
      </div>
    </section>
  );
}
