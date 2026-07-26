import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Toast({ message, visible }) {
  if (!visible) return null;

  return (
    <div
      id="toast-notification"
      className="active"
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        background: 'var(--card-solid)',
        border: '1px solid var(--border-color)',
        padding: '0.75rem 1.25rem',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--hover-shadow)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.6rem',
        zIndex: 10005,
        transition: 'all 0.3s ease'
      }}
    >
      <CheckCircle2 size={18} style={{ color: 'var(--color-success)' }} />
      <span id="toast-message">{message}</span>
    </div>
  );
}
