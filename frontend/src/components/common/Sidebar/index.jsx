import { NavLink } from 'react-router-dom';
import styles from './sidebar.module.css';
import { useAuth } from '../../../context/AuthContext.js';
import { fetchTaskStats } from '../../../services/taskService.js';
import { useEffect, useState } from 'react';

export default function Sidebar () {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  useEffect(() => { if (user) fetchTaskStats().then(setStats); }, [user]);
  return (
    <aside className={styles.sidebar}>
      <div className={styles.section}>
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/tasks">Tasks {stats && <span className={styles.badge}>{stats.total}</span>}</NavLink>
        <NavLink to="/categories">Categories</NavLink>
        <NavLink to="/profile">Profile</NavLink>
      </div>
      {stats && (
        <div className={styles.meta}>
          <div><strong>{stats.completed}</strong><span>Done</span></div>
          <div><strong>{stats.pending}</strong><span>Pending</span></div>
          <div><strong>{stats.overdue}</strong><span>Overdue</span></div>
        </div>
      )}
    </aside>
  );
}
