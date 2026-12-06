import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from '../components/Icons';
import { getRouteMeta } from '../config/routes';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  useDocumentMeta(getRouteMeta('/404'));

  return (
    <section className={`container ${styles.page}`} aria-labelledby="not-found-title">
      <p className="eyebrow">Error 404</p>
      <h1 id="not-found-title" className={styles.title}>
        This page doesn’t exist.
      </h1>
      <p className={styles.text}>The link may be broken, or the page may have moved.</p>
      <ul className={styles.links}>
        <li>
          <Link to="/" className="button button-primary">
            <ArrowLeft size={16} /> Back to the homepage
          </Link>
        </li>
        <li>
          <Link to={{ pathname: '/', hash: '#work' }} className="text-link">
            See my work <ArrowRight size={16} />
          </Link>
        </li>
      </ul>
    </section>
  );
}
