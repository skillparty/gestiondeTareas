import styles from './input.module.css';
import { cn } from '../../../utils/helpers.js';

export default function Input ({ className, error, label, ...rest }) {
  return (
    <label className={styles.wrapper}>
      {label && <span className={styles.label}>{label}</span>}
      <input className={cn(styles.input, error && styles.error, className)} {...rest} />
      {error && <span className={styles.msg}>{error}</span>}
    </label>
  );
}
