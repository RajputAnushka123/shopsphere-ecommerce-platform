import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Icon } from '../../components/Icons';
import { Button, InputField } from '../../components/UI';

export function LoginPage() {
  const { navigate, login } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please enter both your email address and password.');
      return;
    }

    setSubmitting(true);
    const res = await login({ email: email.trim(), password, role: 'CUSTOMER' });
    setSubmitting(false);

    if (res && res.error) {
      setErrorMsg(res.error);
    }
  };

  const handleDemoCustomer = async () => {
    setErrorMsg('');
    setSubmitting(true);
    const res = await login({
      email: 'ganesha@example.com',
      password: 'password123',
      role: 'CUSTOMER',
    });
    setSubmitting(false);
    if (res && res.error) setErrorMsg(res.error);
  };

  const handleDemoAdmin = async () => {
    setErrorMsg('');
    setSubmitting(true);
    const res = await login({
      email: 'admin@shopsphere.com',
      password: 'admin123',
      role: 'ADMIN',
    });
    setSubmitting(false);
    if (res && res.error) setErrorMsg(res.error);
  };

  return (
    <main className="auth-shell">
      <div style={{ textAlign: 'center', marginBottom: 18 }}>
        <button
          type="button"
          className="brand-logo brand-logo--dark"
          style={{ margin: '0 auto 10px' }}
          onClick={() => navigate('home')}
        >
          <span className="brand-mark brand-mark--navy">
            <Icon name="bag" size={18} />
          </span>
          <span>ShopSphere</span>
        </button>
        <h1 style={{ margin: '0 0 4px', fontSize: 26, color: 'var(--navy-900)' }}>Welcome back</h1>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14 }}>
          Sign in to your ShopSphere account
        </p>
      </div>

      <div className="auth-card">
        {errorMsg && (
          <div className="alert alert-danger" role="alert">
            <Icon name="alert" size={18} />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <InputField
            id="login-email"
            label="Email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ganesha@example.com"
            autoComplete="email"
          />

          <InputField
            id="login-password"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
          />

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 18,
              fontSize: 13,
            }}
          >
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                cursor: 'pointer',
                color: 'var(--text-secondary)',
              }}
            >
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ accentColor: 'var(--navy-900)' }}
              />
              Remember me
            </label>
          </div>

          <Button type="submit" block size="lg" disabled={submitting}>
            {submitting ? 'Signing In...' : 'Sign In'}
          </Button>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 12 }}>
            <Button
              variant="secondary"
              size="sm"
              disabled={submitting}
              onClick={handleDemoCustomer}
            >
              Demo Customer (Ganesha)
            </Button>
            <Button
              variant="secondary"
              size="sm"
              disabled={submitting}
              onClick={handleDemoAdmin}
            >
              Demo Admin (Shiv)
            </Button>
          </div>

          <p style={{ textAlign: 'center', margin: '18px 0 0', fontSize: 13.5, color: 'var(--text-muted)' }}>
            New to ShopSphere?{' '}
            <button
              type="button"
              onClick={() => navigate('register')}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--navy-900)',
                fontWeight: 700,
                cursor: 'pointer',
                padding: 0,
              }}
            >
              Create an account
            </button>
          </p>
        </form>
      </div>
    </main>
  );
}
