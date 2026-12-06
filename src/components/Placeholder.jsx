import { site } from '../config/site';
import styles from './Placeholder.module.css';

// Marks content Bilal still has to supply, e.g. <Placeholder>TODO: start date</Placeholder>
// renders "[TODO: start date]". Renders nothing once site.showPlaceholders is false.
export default function Placeholder({ children, block = false }) {
  if (!site.showPlaceholders) return null;
  const Tag = block ? 'p' : 'span';
  return <Tag className={`${styles.placeholder} ${block ? styles.block : ''}`}>[{children}]</Tag>;
}
