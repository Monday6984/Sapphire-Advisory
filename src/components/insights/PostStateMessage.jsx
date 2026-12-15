import TextLink from '../common/TextLink';
import styles from './PostStateMessage.module.css';

/** Empty or error message in place of a list of posts. */
export default function PostStateMessage({ heading, text, link, role }) {
  return (
    <div className={styles.message} role={role}>
      <h2 className={styles.heading}>{heading}</h2>
      <p className={styles.text}>{text}</p>
      {link && <TextLink to={link.to}>{link.label}</TextLink>}
    </div>
  );
}
