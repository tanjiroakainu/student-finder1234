import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { user, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/admin', { replace: true });
    }
  }, [user, navigate]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        // Navigation will be handled by useEffect
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="container fade-in-up" style={{ maxWidth: '500px', margin: '50px auto' }}>
      <div className="card galaxy-glow">
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <img 
            src="/logo/logo123.png" 
            alt="QuickFind Logo" 
            style={{ 
              height: '60px', 
              width: 'auto',
              borderRadius: '8px',
              marginBottom: '15px'
            }}
          />
          <h2 style={{ marginBottom: '10px', color: 'var(--text-dark)' }}>
            Quick find students Records Finder
          </h2>
        </div>
        
          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="email">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">
                Password
              </label>
              <input
                type="password"
                id="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
              />
            </div>

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '10px' }}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="loading-spinner"></span>
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-dark)', fontSize: '14px', fontWeight: '600' }}>
            Demo Credentials:
          </p>
          <p style={{ color: 'rgba(4, 39, 64, 0.7)', fontSize: '12px', lineHeight: '1.6' }}>
            <strong style={{ color: 'var(--primary-gold)' }}>Admin:</strong><br />
            Email: admin@gmail.com<br />
            Password: admin123
          </p>
          
          {/* Debug button - remove in production */}
          <button 
            onClick={() => {
              localStorage.clear();
              window.location.reload();
            }}
            style={{ 
              marginTop: '10px', 
              padding: '5px 10px', 
              fontSize: '10px', 
              background: 'rgba(239, 68, 68, 0.1)', 
              color: '#EF4444', 
              border: '1px solid rgba(239, 68, 68, 0.3)', 
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Reset Data (Debug)
          </button>
          
          {/* Migration button - remove in production */}
          <button 
            onClick={() => {
              // Force migration by clearing records and reloading
              localStorage.removeItem('quickfind_records');
              window.location.reload();
            }}
            style={{ 
              marginTop: '5px', 
              padding: '5px 10px', 
              fontSize: '10px', 
              background: 'rgba(190, 143, 39, 0.1)', 
              color: 'var(--primary-gold)', 
              border: '1px solid rgba(190, 143, 39, 0.3)', 
              borderRadius: '4px',
              cursor: 'pointer',
              marginLeft: '5px'
            }}
          >
            Migrate Records
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
