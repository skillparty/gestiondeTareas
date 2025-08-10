import RegisterForm from '../../components/auth/RegisterForm';
import { useAuth } from '../../context/AuthContext.js';
import { Navigate, Link } from 'react-router-dom';

export default function RegisterPage () {
  const { user } = useAuth();
  if (user) return <Navigate to="/" replace />;
  return (
    <div style={{ maxWidth: 480, margin: '2rem auto' }} className="fade-in">
      <h2>Create Account</h2>
      <RegisterForm />
      <p style={{ fontSize: '.8rem', marginTop: '.75rem' }}>Have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}
