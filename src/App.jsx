import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import Sidebar from './components/Sidebar';
import OverviewDashboard from './components/OverviewDashboard';
import {
  RunsView,
  DriversView,
  DocsView,
  CustomersView,
  HubsView,
  RentView,
  RegistrationsView,
  TrainingView,
  RideRequestsView,
  ProfitAndPayoutsView,
  SafetySosView,
  SimplePlaceholderView,
} from './components/ManagementViews';
import {
  INITIAL_RUNS,
  INITIAL_DRIVERS,
  INITIAL_CUSTOMERS,
  INITIAL_HUBS,
  INITIAL_RENT_BOOKINGS,
  INITIAL_REGISTRATIONS,
  INITIAL_TRAINING_BOOKINGS,
  INITIAL_RIDE_REQUESTS,
} from './data/adminData';

export default function App() {
  const [appMode, setAppMode] = useState('customer'); // 'customer' | 'rider'
  const [activeTab, setActiveTab] = useState('dashboard');
  const [runs, setRuns] = useState(INITIAL_RUNS);
  const [drivers, setDrivers] = useState(INITIAL_DRIVERS);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [hubs] = useState(INITIAL_HUBS);
  const [rentBookings, setRentBookings] = useState(INITIAL_RENT_BOOKINGS);
  const [registrations, setRegistrations] = useState(INITIAL_REGISTRATIONS);
  const [trainings, setTrainings] = useState(INITIAL_TRAINING_BOOKINGS);
  const [rideRequests, setRideRequests] = useState(INITIAL_RIDE_REQUESTS);

  const alertCount =
    drivers.reduce(
      (acc, d) => acc + d.documents.filter((doc) => doc.status !== 'approved').length,
      0
    ) + customers.filter((c) => c.passStatus === 'expiring').length;

  const handleSwitchMode = (mode) => {
    setAppMode(mode);
    setActiveTab('dashboard');
  };

  const handleUpdateRunStatus = (runId, nextStatus) => {
    setRuns((prev) => prev.map((r) => (r.id === runId ? { ...r, status: nextStatus } : r)));
  };

  const handleUpdateDocStatus = (driverId, docId, nextStatus) => {
    setDrivers((prev) =>
      prev.map((d) =>
        d.id === driverId
          ? {
              ...d,
              documents: d.documents.map((doc) =>
                doc.id === docId ? { ...doc, status: nextStatus, reason: '' } : doc
              ),
            }
          : d
      )
    );
  };

  const handleRenewPass = (customerId) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customerId ? { ...c, passStatus: 'active', daysLeft: 30 } : c
      )
    );
  };

  const handleUpdateBookingStatus = (bookingId, nextStatus, driverName) => {
    setRentBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? { ...b, status: nextStatus, driverName: driverName || b.driverName }
          : b
      )
    );
  };

  const handleVerifyCaptain = (regId) => {
    const cap = registrations.find((r) => r.id === regId);
    if (!cap) return;
    setRegistrations((prev) => prev.filter((r) => r.id !== regId));
    setDrivers((prev) => [
      {
        id: `drv-${Date.now()}`,
        name: cap.name,
        phone: cap.phone,
        vehicle: `${cap.vehicleType} • ${cap.vehicleNumber}`,
        service: cap.vehicleType === 'Van' ? 'school' : 'office',
        region: cap.city.split(',')[0],
        status: 'online',
        rating: 5.0,
        completedRuns: 0,
        earningsMonth: 0,
        documents: [
          { id: 'dl', title: 'Driving Licence (LMV/Transport)', status: 'approved', expiry: '2030', reason: '' },
        ],
      },
      ...prev,
    ]);
  };

  const handleCompleteTraining = (trnId) => {
    setTrainings((prev) =>
      prev.map((t) => (t.id === trnId ? { ...t, status: 'completed' } : t))
    );
  };

  const handleAssignRideDriver = (reqId, driverName) => {
    setRideRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status: 'accepted', driverName } : r))
    );
  };

  const TAB_TITLES = {
    dashboard: 'Overview',
    registrations: 'New Registrations',
    drivers: 'Drivers & Fleet',
    requests: 'Ride Requests',
    runs: 'Runs & Trips',
    profit: 'Route Profit & Payouts',
    training: 'App Training',
    docs: 'Compliance & Docs',
    customers: 'Customers & Passes',
    hubs: 'Hubs & Pickups',
    rent: 'Rent Bookings',
    safety: 'Safety & SOS',
    support: 'Support',
    settings: 'Settings',
    team: 'Team',
  };

  return (
    <div className="app-shell">
      <Sidebar
        appMode={appMode}
        onSwitchMode={handleSwitchMode}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        alertCount={alertCount}
      />

      <main
        style={{
          flex: 1,
          padding: '18px 26px 26px',
          overflowY: 'auto',
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        {/* Persistent Top Bar on Every Page */}
        <header
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            margin: '-18px -26px 0 -26px',
            padding: '14px 26px',
            background: 'linear-gradient(90deg, #e0f2fe 0%, #f8fafc 55%, #fce7f3 100%)',
            borderBottom: '1px solid #e2e8f0',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px' }}>
            <span
              onClick={() => setActiveTab('dashboard')}
              style={{ color: '#64748b', cursor: 'pointer', fontWeight: 500 }}
            >
              Dashboard
            </span>
            {activeTab !== 'dashboard' && (
              <>
                <span style={{ color: '#cbd5e1' }}>/</span>
                <span style={{ color: '#0f2334', fontWeight: 600 }}>
                  {TAB_TITLES[activeTab] || activeTab}
                </span>
              </>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            {/* App Mode Switch in Top Bar */}
            <div
              style={{
                display: 'inline-flex',
                background: 'rgba(15, 23, 42, 0.06)',
                borderRadius: '10px',
                padding: '3px',
              }}
            >
              <button
                onClick={() => handleSwitchMode('customer')}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: appMode === 'customer' ? '#ffffff' : 'transparent',
                  color: appMode === 'customer' ? '#0f2334' : '#64748b',
                  boxShadow: appMode === 'customer' ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
                  transition: 'all 0.15s ease',
                }}
              >
                Customer App
              </button>
              <button
                onClick={() => handleSwitchMode('rider')}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: appMode === 'rider' ? '#ffffff' : 'transparent',
                  color: appMode === 'rider' ? '#0f2334' : '#64748b',
                  boxShadow: appMode === 'rider' ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
                  transition: 'all 0.15s ease',
                }}
              >
                Rider / Driver App
              </button>
            </div>

            <button
              onClick={() => setActiveTab(appMode === 'customer' ? 'customers' : 'docs')}
              style={{
                position: 'relative',
                background: 'rgba(255,255,255,0.85)',
                border: '1px solid rgba(15,23,42,0.08)',
                borderRadius: '10px',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#475569',
              }}
            >
              <Bell size={16} />
              {alertCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-4px',
                    right: '-4px',
                    background: '#ec4899',
                    color: '#fff',
                    fontSize: '10px',
                    fontWeight: 700,
                    width: '17px',
                    height: '17px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {alertCount}
                </span>
              )}
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '13px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                SA
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#0f2334', lineHeight: 1.1 }}>
                  RouteMate Admin
                </div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>Super Admin</div>
              </div>
            </div>
          </div>
        </header>
        {activeTab === 'dashboard' && (
          <OverviewDashboard
            runs={runs}
            drivers={drivers}
            customers={customers}
            hubs={hubs}
            rentBookings={rentBookings}
            onNavigate={setActiveTab}
          />
        )}
        {activeTab === 'runs' && (
          <RunsView runs={runs} onUpdateRunStatus={handleUpdateRunStatus} />
        )}
        {activeTab === 'profit' && <ProfitAndPayoutsView runs={runs} />}
        {activeTab === 'safety' && <SafetySosView />}
        {activeTab === 'registrations' && (
          <RegistrationsView
            registrations={registrations}
            onVerifyCaptain={handleVerifyCaptain}
          />
        )}
        {activeTab === 'drivers' && <DriversView drivers={drivers} />}
        {activeTab === 'requests' && (
          <RideRequestsView
            requests={rideRequests}
            onAssignDriver={handleAssignRideDriver}
          />
        )}
        {activeTab === 'training' && (
          <TrainingView
            trainings={trainings}
            onCompleteTraining={handleCompleteTraining}
          />
        )}
        {activeTab === 'docs' && (
          <DocsView drivers={drivers} onUpdateDocStatus={handleUpdateDocStatus} />
        )}
        {activeTab === 'customers' && (
          <CustomersView customers={customers} onRenewPass={handleRenewPass} />
        )}
        {activeTab === 'hubs' && <HubsView hubs={hubs} />}
        {activeTab === 'rent' && (
          <RentView
            rentBookings={rentBookings}
            onUpdateBookingStatus={handleUpdateBookingStatus}
          />
        )}
        {activeTab === 'support' && (
          <SimplePlaceholderView
            title="Support & Safety Desk"
            description="24/7 parent SMS logs, SOS alerts, and driver support tickets."
          />
        )}
        {activeTab === 'settings' && (
          <SimplePlaceholderView
            title="Platform Settings"
            description="Configure RouteMate pricing, 500m hub radius, and notification rules."
          />
        )}
        {activeTab === 'team' && (
          <SimplePlaceholderView
            title="Admin Team & Roles"
            description="Manage dispatchers, fleet managers, and regional operations leads."
          />
        )}
      </main>
    </div>
  );
}
