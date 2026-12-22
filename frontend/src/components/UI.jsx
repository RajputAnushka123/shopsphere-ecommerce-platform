import React from 'react';
import { Icon } from './Icons';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  block = false,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = [
    'btn',
    `btn-${variant}`,
    size !== 'md' ? `btn-${size}` : '',
    block ? 'btn-block' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

export function InputField({
  label,
  id,
  error,
  type = 'text',
  className = '',
  ...props
}) {
  return (
    <div className={`form-field ${className}`}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        className={`form-input ${error ? 'is-error' : ''}`}
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error && <div className="form-error">{error}</div>}
    </div>
  );
}

export function StatusBadge({ status }) {
  const normalized = String(status || '').toLowerCase();
  let tone = 'neutral';

  if (['in stock', 'active', 'healthy', 'delivered', 'paid'].includes(normalized)) {
    tone = 'success';
  } else if (['low stock', 'processing', 'pending'].includes(normalized)) {
    tone = 'warning';
  } else if (['out of stock', 'out_of_stock', 'suspended', 'cancelled'].includes(normalized)) {
    tone = 'danger';
  } else if (['shipped', 'info'].includes(normalized)) {
    tone = 'info';
  }

  const display =
    status === 'OUT_OF_STOCK'
      ? 'Out of Stock'
      : status === 'ACTIVE'
      ? 'Active'
      : status;

  return <span className={`badge badge-${tone}`}>{display}</span>;
}

export function ConfirmDialog({ dialog, onClose }) {
  if (!dialog) return null;
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <div className="modal-panel" style={{ maxWidth: 420 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '10px',
              background: 'var(--danger-100)',
              color: 'var(--danger-600)',
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
            }}
          >
            <Icon name="alert" size={20} />
          </div>
          <h3 id="confirm-title" style={{ margin: 0, fontSize: 18, color: 'var(--navy-900)' }}>
            {dialog.title}
          </h3>
        </div>
        <p style={{ margin: '0 0 22px', color: 'var(--text-secondary)', fontSize: 14 }}>
          {dialog.message}
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant={dialog.tone === 'danger' ? 'danger' : 'primary'}
            onClick={dialog.onConfirm}
          >
            {dialog.confirmLabel || 'Confirm'}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function ToastContainer({ toasts }) {
  if (!toasts.length) return null;
  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast--${t.tone}`}>
          <Icon name={t.tone === 'danger' ? 'alert' : 'check'} size={16} />
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="product-card" aria-hidden="true">
      <div className="skeleton-box" style={{ aspectRatio: '1 / 1', borderRadius: 0 }} />
      <div className="product-body">
        <div className="skeleton-box" style={{ height: 12, width: '45%' }} />
        <div className="skeleton-box" style={{ height: 18, width: '85%' }} />
        <div className="skeleton-box" style={{ height: 14, width: '40%' }} />
        <div className="skeleton-box" style={{ height: 38, width: '100%', marginTop: 10 }} />
      </div>
    </div>
  );
}

export function EmptyState({ icon = 'box', title, message, actionLabel, onAction }) {
  return (
    <div
      className="card"
      style={{
        padding: '52px 24px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: '14px',
          background: 'var(--navy-50)',
          color: 'var(--navy-900)',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <Icon name={icon} size={26} />
      </div>
      <h3 style={{ margin: 0, fontSize: 18, color: 'var(--navy-900)' }}>{title}</h3>
      <p style={{ margin: 0, maxWidth: 400, color: 'var(--text-muted)', fontSize: 14 }}>
        {message}
      </p>
      {actionLabel && onAction && (
        <Button onClick={onAction} style={{ marginTop: 6 }}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export function UnauthorizedState({ onSignInAdmin, onBackHome }) {
  return (
    <main className="auth-shell">
      <div className="auth-card" style={{ textAlign: 'center' }}>
        <div
          style={{
            width: 54,
            height: 54,
            margin: '0 auto 14px',
            borderRadius: '14px',
            background: 'var(--danger-100)',
            color: 'var(--danger-600)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <Icon name="lock" size={26} />
        </div>
        <h1 style={{ margin: '0 0 8px', fontSize: 22, color: 'var(--navy-900)' }}>Unauthorized Access</h1>
        <p style={{ margin: '0 0 22px', color: 'var(--text-muted)', fontSize: 14 }}>
          You need Store Administrator permissions to access the Admin Dashboard. Sign in with an
          admin account or return to the customer storefront.
        </p>
        <div style={{ display: 'grid', gap: 10 }}>
          <Button onClick={onSignInAdmin} block>
            Sign In as Demo Admin
          </Button>
          <Button variant="secondary" onClick={onBackHome} block>
            Return to Storefront
          </Button>
        </div>
      </div>
    </main>
  );
}
