import React from 'react';
import AuthProvider from './components/Authentication/AuthProvider';
import SSOLogin from './components/Authentication/SSOLogin';
import { useAuth } from './hooks/useAuth';
import './App.scss';

// Main app content after authentication
const AuthenticatedApp: React.FC = () => {
  const { authState, logout } = useAuth();

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>🔐 Identity Verification Platform</h1>
          <div className="user-info">
            <span>Welcome, {authState.user?.name}</span>
            <span className="user-role">({authState.user?.roles.join(', ')})</span>
            <button onClick={logout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>
      
      <main className="app-main">
        <div className="dashboard-placeholder">
          <h2>🚀 Dashboard Coming Soon!</h2>
          <p>Your authentication is working perfectly. Next we'll build:</p>
          <ul>
            <li>✅ Role-based access control (RBAC)</li>
            <li>✅ Real-time verification dashboard</li>
            <li>✅ Audit logging system</li>
            <li>✅ API key management</li>
          </ul>
        </div>
      </main>
    </div>
  );
};

// Main App component with auth routing
const AppContent: React.FC = () => {
  const { authState } = useAuth();

  // Show loading spinner while checking auth
  if (authState.loading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Checking authentication...</p>
        </div>
      </div>
    );
  }

  // Show login if not authenticated
  if (!authState.isAuthenticated) {
    return <SSOLogin />;
  }

  // Show main app if authenticated
  return <AuthenticatedApp />;
};

// Root App component with AuthProvider
function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
