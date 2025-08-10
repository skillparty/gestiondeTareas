import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext.js';
import { useTheme } from '../../../context/ThemeContext.js';
import Button from '../Button';
import styles from './navbar.module.css';
import { Sun, Moon } from 'lucide-react';

export default function Navbar () {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  return (
    <header className={styles.navbar}>
      <div className={styles.left}>
        <Link to="/" className={styles.brand}>Task<span>Manager</span></Link>
        {user && (
          <nav className={styles.links}>
            <NavLink to="/" end>Dashboard</NavLink>
            <NavLink to="/tasks">Tasks</NavLink>
            <NavLink to="/categories">Categories</NavLink>
          </nav>
        )}
      </div>
      <div className={styles.right}>
        <Button variant="secondary" onClick={toggleTheme} aria-label="toggle theme" className={styles.iconBtn}>{theme === 'dark' ? <Sun size={16}/> : <Moon size={16}/>}</Button>
        {user ? (
          <div className={styles.userBox}>
            <Link to="/profile" className={styles.avatar}>{user.name?.[0] || 'U'}</Link>
            <Button variant="secondary" onClick={logout}>Logout</Button>
          </div>
        ) : (
          <div className={styles.authLinks}>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>
        )}
      </div>
    </header>
  );
}
