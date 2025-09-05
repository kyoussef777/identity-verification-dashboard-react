import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import type { SSOProvider } from '../../types/auth';
import './SSOLogin.scss';

// Available SSO providers with their branding
const SSO_PROVIDERS: SSOProvider[] = [
  { name: 'okta', displayName: 'Okta', color: '#007dc1' },
  { name: 'auth0', displayName: 'Auth0', color: '#eb5424' },
  { name: 'google', displayName: 'Google Workspace', color: '#4285f4' },
];

const SSOLogin: React.FC = () => {
  const [selectedProvider, setSelectedProvider] = useState<string>('okta');
  const { authState, login } = useAuth();

  const handleSSOLogin = async () => {
    await login(selectedProvider);
  };

  if (authState.loading) {
    return (
      <div className="sso-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Authenticating with {selectedProvider}...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sso-container">
      <div className="sso-card">
        <div className="sso-header">
          <h2>🔐 Enterprise SSO Login</h2>
          <p>Select your identity provider to access the platform</p>
        </div>

        {authState.error && (
          <div className="error-banner">
            <span>❌</span>
            {authState.error}
          </div>
        )}

        <div className="provider-selection">
          <label>Identity Provider:</label>
          <div className="provider-options">
            {SSO_PROVIDERS.map((provider) => (
              <button
                key={provider.name}
                className={`provider-btn ${selectedProvider === provider.name ? 'selected' : ''}`}
                onClick={() => setSelectedProvider(provider.name)}
                style={{ borderColor: provider.color }}
              >
                <div className="provider-info">
                  <span className="provider-name">{provider.displayName}</span>
                  <span className="provider-desc">
                    {provider.name === 'okta' && 'Platform Admin Access'}
                    {provider.name === 'auth0' && 'Developer Access'}
                    {provider.name === 'google' && 'Viewer Access'}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <button 
          className="login-btn"
          onClick={handleSSOLogin}
          disabled={authState.loading}
          style={{ backgroundColor: SSO_PROVIDERS.find(p => p.name === selectedProvider)?.color }}
        >
          {authState.loading ? 'Authenticating...' : `Login with ${SSO_PROVIDERS.find(p => p.name === selectedProvider)?.displayName}`}
        </button>

        <div className="auth-info">
          <h4>🎓 What's happening here?</h4>
          <ul>
            <li><strong>SSO Simulation:</strong> In real life, this would redirect to your identity provider</li>
            <li><strong>SAML Flow:</strong> The provider would send back a signed assertion</li>
            <li><strong>JWT Creation:</strong> Our backend would create a JWT with user permissions</li>
            <li><strong>Different Roles:</strong> Each provider simulates different user roles</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SSOLogin;