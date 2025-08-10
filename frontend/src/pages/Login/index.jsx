import LoginForm from '../../components/auth/LoginForm';
import { useAuth } from '../../context/AuthContext.js';
import { Navigate, Link } from 'react-router-dom';

export default function LoginPage () {
  const { user } = useAuth();
  if (user) return <Navigate to="/" replace />;
  return (
    <div style={{ maxWidth: 420, margin: '2rem auto' }} className="fade-in">
      <h2>Login</h2>
      <LoginForm />
      <p style={{ fontSize: '.8rem', marginTop: '.75rem' }}>No account? <Link to="/register">Register</Link></p>
    </div>
  );
}
