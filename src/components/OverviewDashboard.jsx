import React, { useState } from 'react';
import {
  Route,
  IndianRupee,
  Ticket,
  CarFront,
  AlertCircle,
  Bell,
  ArrowRight,
  Radio,
  GraduationCap,
  Bus,
} from 'lucide-react';
import { MONTHLY_REVENUE_CHART } from '../data/adminData';

export default function OverviewDashboard({
  runs,
  drivers,
  customers,
  rentBookings,
  onNavigate,
}) {
  const [hoveredBar, setHoveredBar] = useState(null);

  const totalRevenue = runs.reduce((acc, r) => acc + r.revenueMonth, 0);
  const onlineDrivers = drivers.filter((d) => d.status !== 'offline').length;
  const expiringCount =
    customers.filter((c) => c.passStatus === 'expiring').length +
    drivers.reduce(
      (acc, d) => acc + d.documents.filter((doc) => doc.status !== 'approved').length,
      0
    );

  const kpis = [
    {
      label: 'ACTIVE RUNS',
      value: runs.length,
      sub: 'School & Office',
      badge: 'Live',
      badgeBg: '#e0f2fe',
      badgeColor: '#0369a1',
      icon: Route,
      iconBg: '#e0f2fe',
      iconColor: '#0ea5e9',
    },
    {
      label: 'MONTHLY REVENUE',
      value: `₹${(totalRevenue / 100000).toFixed(2)}L`,
      sub: 'Passes & Rent',
      badge: 'Settled',
      badgeBg: '#dcfce7',
      badgeColor: '#15803d',
      icon: IndianRupee,
      iconBg: '#dcfce7',
      iconColor: '#16a34a',
    },
    {
      label: 'ACTIVE PASSES',
      value: customers.length * 240 + 84,
      sub: 'Monthly & Yearly',
      badge: 'Active',
      badgeBg: '#fce7f3',
      badgeColor: '#be185d',
      icon: Ticket,
      iconBg: '#fce7f3',
      iconColor: '#ec4899',
    },
    {
      label: 'ONLINE DRIVERS',
      value: `${onlineDrivers}/${drivers.length}`,
      sub: 'Verified Fleet',
      badge: 'Fleet',
      badgeBg: '#f1f5f9',
      badgeColor: '#334155',
      icon: CarFront,
      iconBg: '#f1f5f9',
      iconColor: '#0f2334',
    },
    {
      label: 'PENDING ALERTS',
      value: expiringCount,
      sub: 'Docs & Expiring',
      badge: 'Action',
      badgeBg: '#fef3c7',
      badgeColor: '#b45309',
      icon: AlertCircle,
      iconBg: '#fef3c7',
      iconColor: '#d97706',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* 5 KPI Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
          gap: '12px',
        }}
      >
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="glass-card"
              style={{ padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '10.5px', fontWeight: 700, color: '#64748b', letterSpacing: '0.4px' }}>
                    {kpi.label}
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: 700, color: '#0f2334', marginTop: '6px', letterSpacing: '-0.5px' }}>
                    {kpi.value}
                  </div>
                </div>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '9px',
                    background: kpi.iconBg,
                    color: kpi.iconColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={16} />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px' }}>
                <span style={{ color: '#64748b' }}>{kpi.sub}</span>
                <span
                  style={{
                    background: kpi.badgeBg,
                    color: kpi.badgeColor,
                    padding: '2px 8px',
                    borderRadius: '6px',
                    fontWeight: 600,
                  }}
                >
                  {kpi.badge}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Middle Row: 2/3 Bar Chart + 1/3 Latest Ride Requests */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.7fr) minmax(0, 1fr)',
          gap: '14px',
        }}
      >
        {/* Left 2/3: Revenue Chart */}
        <div
          className="glass-card"
          style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f2334', letterSpacing: '0.4px', textTransform: 'uppercase' }}>
                Revenue by Month
              </div>
              <div style={{ fontSize: '12px', color: '#64748b', marginTop: '3px' }}>
                Total collections distributed across School Van, Office Commute & Driver Rent
              </div>
            </div>
            <button
              onClick={() => onNavigate('runs')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                border: 'none',
                background: 'transparent',
                color: '#0ea5e9',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              View Runs <ArrowRight size={13} />
            </button>
          </div>

          <div
            style={{
              height: '200px',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '18px',
              padding: '16px 12px 4px',
              borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
            }}
          >
            {MONTHLY_REVENUE_CHART.map((item) => {
              const heightPct = Math.round((item.revenue / 5.2) * 100);
              const isHovered = hoveredBar === item.month;
              return (
                <div
                  key={item.month}
                  onMouseEnter={() => setHoveredBar(item.month)}
                  onMouseLeave={() => setHoveredBar(null)}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                    position: 'relative',
                    height: '100%',
                    justifyContent: 'flex-end',
                  }}
                >
                  {isHovered && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '-10px',
                        background: '#0f2334',
                        color: '#fff',
                        fontSize: '10.5px',
                        fontWeight: 600,
                        padding: '4px 8px',
                        borderRadius: '6px',
                        whiteSpace: 'nowrap',
                        zIndex: 10,
                      }}
                    >
                      ₹{item.revenue}L • {item.trips} trips
                    </div>
                  )}
                  <div
                    style={{
                      width: '100%',
                      maxWidth: '46px',
                      height: `${heightPct}%`,
                      background: isHovered
                        ? 'linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)'
                        : 'linear-gradient(180deg, #0ea5e9 0%, #0369a1 100%)',
                      borderRadius: '8px 8px 0 0',
                      transition: 'height 0.3s ease, background 0.2s ease',
                    }}
                  />
                  <span style={{ fontSize: '11.5px', color: '#64748b', fontWeight: 500 }}>
                    {item.month}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', color: '#64748b' }}>
            <span>Automatic real-time calculation via active passes</span>
            <span style={{ fontWeight: 600, color: '#0f2334' }}>System Status: Live & Synced</span>
          </div>
        </div>

        {/* Right 1/3: Latest Ride Requests */}
        <div
          className="glass-card"
          style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f2334', letterSpacing: '0.4px', textTransform: 'uppercase' }}>
                Latest Ride Requests
              </div>
              <div style={{ fontSize: '12px', color: '#64748b', marginTop: '3px' }}>
                One-Day & Subscription dispatch feed
              </div>
            </div>
            <button
              onClick={() => onNavigate('requests')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                border: 'none',
                background: 'transparent',
                color: '#0ea5e9',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              View <ArrowRight size={13} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
            {rentBookings.slice(0, 3).map((b) => (
              <div
                key={b.id}
                onClick={() => onNavigate('rent')}
                style={{
                  padding: '10px 12px',
                  borderRadius: '11px',
                  background: 'rgba(255,255,255,0.75)',
                  border: '1px solid rgba(15,23,42,0.05)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#0f2334' }}>
                    {b.customerName} • {b.carModel}
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>
                    {b.date}, {b.time}
                  </div>
                </div>
                <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#0ea5e9' }}>
                  ₹{b.estimatedPay}
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', color: '#64748b', paddingTop: '8px', borderTop: '1px solid rgba(15,23,42,0.06)' }}>
            <span>Live dispatch inbox</span>
            <span style={{ fontWeight: 600, color: '#16a34a' }}>Inbox Active</span>
          </div>
        </div>
      </div>

      {/* Bottom Row: 2 Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '14px',
        }}
      >
        <div className="glass-card" style={{ padding: '18px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#0f2334', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
              Active Runs & Settlements
            </span>
            <button
              onClick={() => onNavigate('runs')}
              style={{ border: 'none', background: 'transparent', color: '#0ea5e9', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
            >
              All Runs →
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {runs.slice(0, 3).map((r) => (
              <div
                key={r.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '9px 12px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.65)',
                  fontSize: '12.5px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {r.service === 'school' ? <GraduationCap size={15} color="#d97706" /> : <Bus size={15} color="#0ea5e9" />}
                  <span style={{ fontWeight: 600, color: '#0f2334' }}>
                    {r.startLocation} → {r.endLocation}
                  </span>
                </div>
                <span style={{ fontWeight: 700, color: '#0f2334' }}>₹{(r.revenueMonth / 1000).toFixed(0)}K</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card" style={{ padding: '18px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#0f2334', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
              Quick Operations
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <button
              onClick={() => onNavigate('registrations')}
              style={{
                padding: '12px',
                borderRadius: '11px',
                border: '1px solid rgba(14, 165, 233, 0.25)',
                background: 'rgba(224, 242, 254, 0.6)',
                color: '#0369a1',
                fontWeight: 600,
                fontSize: '12.5px',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              Verify New Captains →
            </button>
            <button
              onClick={() => onNavigate('training')}
              style={{
                padding: '12px',
                borderRadius: '11px',
                border: '1px solid rgba(236, 72, 153, 0.25)',
                background: 'rgba(252, 231, 243, 0.6)',
                color: '#be185d',
                fontWeight: 600,
                fontSize: '12.5px',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              App Training Slots →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
