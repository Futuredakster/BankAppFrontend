import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api/authApi';
import { useAuth } from '../auth/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login: setSession } = useAuth();
  const [credentials, setCredentials] = useState({ name: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await login(credentials);
      setSession(res.data.token);
      navigate('/');
    } catch {
      setError('Invalid name or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Login</h1>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <h3>Sign in to your account</h3>
        <input
          className="input"
          placeholder="Name"
          value={credentials.name}
          onChange={(e) => setCredentials({ ...credentials, name: e.target.value })}
          required
        />
        <input
          className="input"
          placeholder="Password"
          type="password"
          value={credentials.password}
          onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
          required
        />

        {error && <div className="error">{error}</div>}

        <div className="hint">
          Username: <strong>admin</strong> &nbsp;·&nbsp; Password: <strong>password123</strong>
        </div>

        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
