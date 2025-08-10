import styles from './button.module.css';
import { cn } from '../../../utils/helpers.js';

export default function Button ({ as:Tag='button', variant='primary', size='md', className, ...rest }) {
  return <Tag className={cn(styles.btn, styles[variant], styles[size], className)} {...rest} />;
}
