import React from 'react';
import {
  Home,
  Route,
  FileCheck2,
  Users,
  MapPin,
  CarFront,
  Headphones,
  Settings,
  UserPlus,
  LogOut,
  Bell,
  ClipboardCheck,
  GraduationCap,
  Radio,
  IndianRupee,
  ShieldAlert,
} from 'lucide-react';
import { RouteMateAppIcon } from './RouteMateLogo';

const CUSTOMER_NAV = [
  { id: 'dashboard', label: 'Dashboard Overview', icon: Home },
  { id: 'customers', label: 'Customers & Passes', icon: Users },
  { id: 'hubs', label: 'Hubs & Pickups', icon: MapPin },
  { id: 'rent', label: 'Rent Bookings', icon: CarFront },
  { id: 'safety', label: 'Safety & SOS', icon: ShieldAlert },
];

const RIDER_NAV = [
  { id: 'dashboard', label: 'Dashboard Overview', icon: Home },
  { id: 'registrations', label: 'New Registrations', icon: ClipboardCheck },
  { id: 'drivers', label: 'Drivers & Fleet', icon: CarFront },
  { id: 'requests', label: 'Ride Requests', icon: Radio },
  { id: 'runs', label: 'Runs & Trips', icon: Route },
  { id: 'profit', label: 'Route Profit & Payouts', icon: IndianRupee },
  { id: 'training', label: 'App Training', icon: GraduationCap },
  { id: 'docs', label: 'Compliance & Docs', icon: FileCheck2 },
];

const BOTTOM_ITEMS = [
  { id: 'support', label: 'Support', icon: Headphones },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'team', label: 'Team', icon: UserPlus },
];

export default function Sidebar({
  appMode,
  onSwitchMode,
  activeTab,
  onSelectTab,
  alertCount = 0,
}) {
  const navItems = appMode === 'customer' ? CUSTOMER_NAV : RIDER_NAV;

  return (
    <aside
      style={{
        width: '246px',
        minWidth: '246px',
        background: 'linear-gradient(180deg, #e0f2fe 0%, #f8fafc 52%, #fce7f3 100%)',
        borderRight: '1px solid #e2e8f0',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '20px 14px',
      }}
    >
      <div>
        {/* Brand Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '4px 6px 14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <RouteMateAppIcon size={30} />
            <div>
              <div style={{ fontSize: '15px', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.3px' }}>
                <span style={{ color: '#0F2334' }}>Route</span>
                <span style={{ color: '#0EA5E9' }}>Mate</span>
                <span style={{ color: '#EC4899' }}>.in</span>
              </div>
              <div style={{ fontSize: '10.5px', color: '#64748b', fontWeight: 500, marginTop: '2px' }}>
                {appMode === 'customer' ? 'Customer Side' : 'Rider / Driver Side'}
              </div>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <div style={{ fontSize: '10px', fontWeight: 700, color: '#9ca3af', letterSpacing: '0.6px', textTransform: 'uppercase', padding: '0 10px 8px' }}>
          {appMode === 'customer' ? 'Customer Management' : 'Driver Operations'}
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                className={`sidebar-nav-btn ${isActive ? 'active' : ''}`}
                onClick={() => onSelectTab(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  borderRadius: '11px',
                  border: isActive ? '1px solid rgba(255,255,255,0.95)' : '1px solid transparent',
                  background: isActive ? 'rgba(255, 255, 255, 0.88)' : 'transparent',
                  color: isActive ? '#111827' : '#6b7280',
                  fontWeight: isActive ? 600 : 500,
                  fontSize: '13.5px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  boxShadow: isActive ? 'var(--shadow-pill)' : 'none',
                  transition: 'all 0.15s ease',
                }}
              >
                <Icon size={16} strokeWidth={isActive ? 2.2 : 1.8} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Utility Links */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', paddingTop: '16px' }}>
        {BOTTOM_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '9px 12px',
                borderRadius: '10px',
                border: 'none',
                background: isActive ? 'rgba(255, 255, 255, 0.7)' : 'transparent',
                color: isActive ? '#111827' : '#6b7280',
                fontWeight: isActive ? 600 : 500,
                fontSize: '13px',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <Icon size={15} strokeWidth={1.8} />
              <span>{item.label}</span>
            </button>
          );
        })}
        <button
          onClick={() => alert('Logged out of RouteMate Admin')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '9px 12px',
            borderRadius: '10px',
            border: 'none',
            background: 'transparent',
            color: '#6b7280',
            fontWeight: 500,
            fontSize: '13px',
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          <LogOut size={15} strokeWidth={1.8} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}
