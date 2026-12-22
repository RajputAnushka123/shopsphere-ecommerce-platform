import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Icon } from '../../components/Icons';
import { Button, InputField } from '../../components/UI';

export function RegisterPage() {
  const { navigate, registerCustomer } = useStore();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [bannerError, setBannerError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = (data) => {
    const next = {};
    if (!data.fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (data.password.length < 8) {
      next.password = 'Password must be at least 8 characters.';
    }
    if (data.confirmPassword !== data.password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBannerError('');
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    const result = await registerCustomer({
      name: form.fullName,
      email: form.email,
      password: form.password,
    });
    setSubmitting(false);

    if (result && result.error) {
      setBannerError(result.error);
      return;
    }
    setSuccess(true);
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
        <h1 style={{ margin: '0 0 4px', fontSize: 26, color: 'var(--navy-900)' }}>
          Create your account
        </h1>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14 }}>
          Join ShopSphere for fast checkout and order tracking.
        </p>
      </div>

      <div className="auth-card">
        {success ? (
          <div style={{ textAlign: 'center' }}>
            <div className="alert alert-success" style={{ textAlign: 'left' }}>
              <Icon name="check" size={18} />
              <div>
                <strong>Account Created!</strong>
                <div>Welcome to ShopSphere, {form.fullName || 'Customer'}. Your account is ready.</div>
              </div>
            </div>
            <Button block onClick={() => navigate('home')}>
              Start Shopping
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {bannerError && (
              <div className="alert alert-danger" role="alert">
                <Icon name="alert" size={18} />
                <span>{bannerError}</span>
              </div>
            )}

            <InputField
              id="reg-name"
              label="Full name"
              placeholder="Ganesha"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              error={errors.fullName}
            />

            <InputField
              id="reg-email"
              label="Email address"
              type="email"
              placeholder="ganesha@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
            />

            <InputField
              id="reg-pass"
              label="Password"
              type="password"
              placeholder="Minimum 8 characters"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              error={errors.password}
            />

            <InputField
              id="reg-confirm"
              label="Confirm password"
              type="password"
              placeholder="Re-enter your password"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              error={errors.confirmPassword}
            />

            <Button type="submit" block size="lg" style={{ marginTop: 8 }} disabled={submitting}>
              {submitting ? 'Creating Account...' : 'Create Account'}
            </Button>

            <p style={{ textAlign: 'center', margin: '18px 0 0', fontSize: 13.5, color: 'var(--text-muted)' }}>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => navigate('login')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--navy-900)',
                  fontWeight: 700,
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                Sign in
              </button>
            </p>
          </form>
        )}
      </div>
    </main>
  );
}
