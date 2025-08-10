import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.js';
import { ThemeProvider } from './context/ThemeContext.js';
import DashboardPage from './pages/Dashboard';
import TasksPage from './pages/Tasks';
import CategoriesPage from './pages/Categories';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import ProfilePage from './pages/Profile';
import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';

function Private ({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ padding: '2rem' }}>Cargando...</div>;
  return user ? children : <Navigate to="/login" replace />;
}

export default function App () {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Layout />
      </AuthProvider>
    </ThemeProvider>
  );
}

function Layout () {
  const { user } = useAuth();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: user ? '240px 1fr' : '1fr', minHeight: '100vh' }}>
      {user && <Sidebar />}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div style={{ flex:1 }}>
          <Routes>
            <Route path="/" element={<Private><DashboardPage /></Private>} />
            <Route path="/tasks" element={<Private><TasksPage /></Private>} />
            <Route path="/categories" element={<Private><CategoriesPage /></Private>} />
            <Route path="/profile" element={<Private><ProfilePage /></Private>} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
