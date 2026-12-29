import React from 'react';
import { X } from 'lucide-react';

export default function SlideOverDrawer({
  isOpen,
  onClose,
  badge,
  title,
  subtitle,
  stats = [],
  details = [],
  description,
  primaryAction,
}) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.35)',
        backdropFilter: 'blur(4px)',
        zIndex: 50,
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '460px',
          height: '100vh',
          background: '#f8fafc',
          boxShadow: '-12px 0 40px rgba(15, 23, 42, 0.18)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'slideInRight 0.2s ease-out',
        }}
      >
        {/* Dark Header matching reference */}
        <div
          style={{
            background: '#0f172a',
            color: '#fff',
            padding: '22px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '12px',
          }}
        >
          <div>
            {badge && (
              <span
                style={{
                  display: 'inline-block',
                  fontSize: '10.5px',
                  fontWeight: 600,
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase',
                  color: '#93c5fd',
                  background: 'rgba(59, 130, 246, 0.18)',
                  padding: '3px 9px',
                  borderRadius: '999px',
                  marginBottom: '8px',
                }}
              >
                {badge}
              </span>
            )}
            <h2 style={{ fontSize: '18px', fontWeight: 600, lineHeight: 1.25 }}>{title}</h2>
            {subtitle && (
              <p style={{ fontSize: '12.5px', color: '#94a3b8', marginTop: '4px' }}>{subtitle}</p>
            )}
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: 'none',
              color: '#cbd5e1',
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* 3-Column Stats */}
          {stats.length > 0 && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${stats.length}, 1fr)`,
                gap: '10px',
                background: '#fff',
                border: '1px solid rgba(15, 23, 42, 0.07)',
                borderRadius: '14px',
                padding: '14px',
              }}
            >
              {stats.map((st) => (
                <div key={st.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '10.5px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>
                    {st.label}
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: st.color || '#0f172a', marginTop: '4px' }}>
                    {st.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Key-Value Details */}
          {details.length > 0 && (
            <div
              style={{
                background: '#fff',
                border: '1px solid rgba(15, 23, 42, 0.07)',
                borderRadius: '14px',
                padding: '16px',
              }}
            >
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px' }}>
                Record Information
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {details.map((d) => (
                  <div
                    key={d.label}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '13px',
                      borderBottom: '1px solid rgba(15, 23, 42, 0.04)',
                      paddingBottom: '8px',
                    }}
                  >
                    <span style={{ color: '#64748b' }}>{d.label}</span>
                    <span style={{ color: '#0f172a', fontWeight: 600, textAlign: 'right' }}>{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Description / Notes */}
          {description && (
            <div
              style={{
                background: '#fff',
                border: '1px solid rgba(15, 23, 42, 0.07)',
                borderRadius: '14px',
                padding: '16px',
              }}
            >
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>
                Notes & Scope
              </div>
              <p style={{ fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>{description}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: '14px 24px',
            background: '#fff',
            borderTop: '1px solid rgba(15, 23, 42, 0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: '8px 16px',
              borderRadius: '9px',
              border: '1px solid rgba(15, 23, 42, 0.12)',
              background: '#fff',
              color: '#334155',
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            Close
          </button>

          {primaryAction && (
            <button
              onClick={primaryAction.onClick}
              style={{
                padding: '8px 18px',
                borderRadius: '9px',
                border: 'none',
                background: primaryAction.color || '#dc2626',
                color: '#fff',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {primaryAction.label}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
