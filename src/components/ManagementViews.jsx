import React, { useState } from 'react';
import {
  Search,
  MoreVertical,
  ShieldCheck,
  Eye,
  Edit3,
  Trash2,
} from 'lucide-react';
import SlideOverDrawer from './SlideOverDrawer';

const badgeStyle = (type) => {
  const map = {
    approved: { bg: '#dcfce7', color: '#15803d' },
    active: { bg: '#dcfce7', color: '#15803d' },
    in_progress: { bg: '#dbeafe', color: '#1d4ed8' },
    in_duty: { bg: '#dbeafe', color: '#1d4ed8' },
    online: { bg: '#dcfce7', color: '#15803d' },
    on_trip: { bg: '#dbeafe', color: '#1d4ed8' },
    pending: { bg: '#fef3c7', color: '#b45309' },
    upcoming: { bg: '#f1f5f9', color: '#475569' },
    offer: { bg: '#fef3c7', color: '#b45309' },
    accepted: { bg: '#e0e7ff', color: '#4338ca' },
    expiring: { bg: '#fee2e2', color: '#b91c1c' },
    rejected: { bg: '#fee2e2', color: '#b91c1c' },
    offline: { bg: '#f3f4f6', color: '#6b7280' },
    completed: { bg: '#f3f4f6', color: '#374151' },
    hub: { bg: '#dbeafe', color: '#1d4ed8' },
  };
  const style = map[type] || { bg: '#f3f4f6', color: '#374151' };
  return {
    background: style.bg,
    color: style.color,
    padding: '4px 10px',
    borderRadius: '999px',
    fontSize: '11px',
    fontWeight: 600,
    textTransform: 'capitalize',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
  };
};

const tableHeaderStyle = {
  padding: '11px 14px',
  fontSize: '11px',
  fontWeight: 600,
  color: '#6b7280',
  textTransform: 'uppercase',
  letterSpacing: '0.4px',
  borderBottom: '1px solid rgba(15,23,42,0.06)',
};

const rowStyle = {
  borderBottom: '1px solid rgba(15,23,42,0.04)',
  cursor: 'pointer',
  transition: 'background 0.15s ease',
};

function ActionMenu({ isOpen, onToggle, onView, editLabel = 'Edit', onEdit, deleteLabel = 'Delete', onDelete }) {
  return (
    <div style={{ position: 'relative', display: 'inline-block' }} onClick={(e) => e.stopPropagation()}>
      <button
        onClick={onToggle}
        style={{
          background: isOpen ? 'rgba(15,23,42,0.06)' : 'transparent',
          border: 'none',
          borderRadius: '8px',
          padding: '6px',
          cursor: 'pointer',
          color: '#64748b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <MoreVertical size={15} />
      </button>

      {isOpen && (
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: '32px',
            width: '175px',
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            boxShadow: '0 10px 30px rgba(15, 23, 42, 0.12)',
            zIndex: 40,
            overflow: 'hidden',
            padding: '4px',
          }}
        >
          <button
            onClick={onView}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '9px',
              padding: '9px 12px',
              border: 'none',
              background: 'transparent',
              fontSize: '12.5px',
              fontWeight: 500,
              color: '#0f172a',
              cursor: 'pointer',
              borderRadius: '8px',
              textAlign: 'left',
            }}
          >
            <Eye size={14} color="#64748b" />
            <span>View Details</span>
          </button>

          {onEdit && (
            <button
              onClick={onEdit}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '9px',
                padding: '9px 12px',
                border: 'none',
                background: 'transparent',
                fontSize: '12.5px',
                fontWeight: 500,
                color: '#0f172a',
                cursor: 'pointer',
                borderRadius: '8px',
                textAlign: 'left',
              }}
            >
              <Edit3 size={14} color="#64748b" />
              <span>{editLabel}</span>
            </button>
          )}

          {onDelete && (
            <div style={{ borderTop: '1px solid #f1f5f9', marginTop: '4px', paddingTop: '4px' }}>
              <button
                onClick={onDelete}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '9px',
                  padding: '9px 12px',
                  border: 'none',
                  background: 'transparent',
                  fontSize: '12.5px',
                  fontWeight: 500,
                  color: '#dc2626',
                  cursor: 'pointer',
                  borderRadius: '8px',
                  textAlign: 'left',
                }}
              >
                <Trash2 size={14} color="#dc2626" />
                <span>{deleteLabel}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function TableFooter({ count }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: '14px',
        marginTop: '8px',
        borderTop: '1px solid rgba(15,23,42,0.06)',
        fontSize: '12px',
        color: '#64748b',
      }}
    >
      <div>
        Showing <strong>1</strong> to <strong>{count}</strong> of <strong>{count}</strong> results
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '7px',
            background: '#0f2334',
            color: '#fff',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 600,
            fontSize: '12px',
          }}
        >
          1
        </span>
      </div>
    </div>
  );
}

function TableSearchHeader({
  title,
  subtitle,
  search,
  onSearch,
  placeholder,
  actionLabel,
  onAction,
  filters,
  activeFilter,
  onFilterChange,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '21px', fontWeight: 700, color: '#0f172a', letterSpacing: '-0.3px' }}>{title}</h1>
          <p style={{ fontSize: '12.5px', color: '#64748b', marginTop: '3px' }}>{subtitle}</p>
        </div>
        {actionLabel && (
          <button
            onClick={onAction}
            style={{
              background: '#0f172a',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              padding: '9px 16px',
              fontSize: '12.5px',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.14)',
            }}
          >
            {actionLabel}
          </button>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255,255,255,0.9)',
            border: '1px solid rgba(15,23,42,0.08)',
            padding: '8px 14px',
            borderRadius: '11px',
            width: '100%',
            maxWidth: '340px',
            boxShadow: '0 1px 3px rgba(15,23,42,0.04)',
          }}
        >
          <Search size={14} color="#9ca3af" />
          <input
            type="text"
            placeholder={placeholder}
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '12.5px', width: '100%' }}
          />
        </div>

        {filters && filters.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            {filters.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => onFilterChange(f.id)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '999px',
                    border: isActive ? '1px solid #0f172a' : '1px solid rgba(15,23,42,0.08)',
                    background: isActive ? '#0f172a' : 'rgba(255,255,255,0.8)',
                    color: isActive ? '#fff' : '#475569',
                    fontSize: '12px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* 1. RUNS & TRIPS TABLE + SLIDER */
export function RunsView({ runs, onUpdateRunStatus }) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const filtered = runs.filter(
    (r) =>
      r.startLocation.toLowerCase().includes(search.toLowerCase()) ||
      r.endLocation.toLowerCase().includes(search.toLowerCase()) ||
      r.driverName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <TableSearchHeader
        title="Runs & Trips"
        subtitle="Click any run row to inspect stops, boarding count, and update trip status."
        search={search}
        onSearch={setSearch}
        placeholder="Search by route, hub, or driver..."
      />

      <div className="glass-card" style={{ padding: '8px 16px 16px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
          <thead>
            <tr>
              <th style={tableHeaderStyle}>Route</th>
              <th style={tableHeaderStyle}>Service & Shift</th>
              <th style={tableHeaderStyle}>Driver</th>
              <th style={tableHeaderStyle}>Boarded</th>
              <th style={tableHeaderStyle}>Revenue</th>
              <th style={tableHeaderStyle}>Status</th>
              <th style={tableHeaderStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((run) => (
              <tr
                key={run.id}
                onClick={() => setSelected(run)}
                style={rowStyle}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.6)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <td style={{ padding: '13px 14px' }}>
                  <div style={{ fontWeight: 600, color: '#111827' }}>
                    {run.startLocation} → {run.endLocation}
                  </div>
                  <div style={{ fontSize: '11px', color: '#6b7280' }}>
                    {run.region} • {run.startTime} ({run.stops.length} stops)
                  </div>
                </td>
                <td style={{ padding: '13px 14px', textTransform: 'capitalize' }}>
                  {run.service} • {run.shift}
                </td>
                <td style={{ padding: '13px 14px' }}>{run.driverName}</td>
                <td style={{ padding: '13px 14px', fontWeight: 600 }}>
                  {run.boarded}/{run.capacity}
                </td>
                <td style={{ padding: '13px 14px', fontWeight: 600 }}>
                  ₹{(run.revenueMonth / 1000).toFixed(0)}K
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <span style={badgeStyle(run.status)}>• {run.status.replace('_', ' ')}</span>
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <ActionMenu
                    isOpen={openMenuId === run.id}
                    onToggle={() => setOpenMenuId(openMenuId === run.id ? null : run.id)}
                    onView={() => { setOpenMenuId(null); setSelected(run); }}
                    editLabel="Cycle Status"
                    onEdit={() => {
                      setOpenMenuId(null);
                      const next = run.status === 'upcoming' ? 'in_progress' : run.status === 'in_progress' ? 'completed' : 'upcoming';
                      onUpdateRunStatus(run.id, next);
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <TableFooter count={filtered.length} />
      </div>

      <SlideOverDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        badge={`${selected?.service || ''} • ${selected?.region || ''}`}
        title={selected ? `${selected.startLocation} → ${selected.endLocation}` : ''}
        subtitle={selected ? `${selected.shift} • Starts at ${selected.startTime}` : ''}
        stats={
          selected
            ? [
                { label: 'Boarded', value: `${selected.boarded}/${selected.capacity}` },
                { label: 'Stops', value: selected.stops.length },
                { label: 'Monthly Rev', value: `₹${(selected.revenueMonth / 1000).toFixed(0)}K`, color: '#16a34a' },
              ]
            : []
        }
        details={
          selected
            ? [
                { label: 'Assigned Driver', value: selected.driverName },
                { label: 'Current Status', value: selected.status.replace('_', ' ').toUpperCase() },
                ...selected.stops.map((s, idx) => ({
                  label: `Stop ${idx + 1}`,
                  value: `${s.title} (${s.time})`,
                })),
              ]
            : []
        }
        primaryAction={
          selected
            ? {
                label: 'Cycle Run Status',
                onClick: () => {
                  const next =
                    selected.status === 'upcoming'
                      ? 'in_progress'
                      : selected.status === 'in_progress'
                      ? 'completed'
                      : 'upcoming';
                  onUpdateRunStatus(selected.id, next);
                  setSelected({ ...selected, status: next });
                },
              }
            : null
        }
      />
    </div>
  );
}

/* 2. DRIVERS & FLEET TABLE + SLIDER */
export function DriversView({ drivers }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const filtered = drivers.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.vehicle.toLowerCase().includes(search.toLowerCase()) ||
      d.region.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || d.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getInitials = (name) =>
    name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <TableSearchHeader
        title="Drivers & Fleet"
        subtitle="Click any driver row to view vehicle details, earnings, and compliance summary."
        search={search}
        onSearch={setSearch}
        placeholder="Search driver, vehicle, or region..."
        actionLabel="+ Add Driver"
        onAction={() => alert('Add Driver modal')}
        filters={[
          { id: 'all', label: `All (${drivers.length})` },
          { id: 'online', label: 'Online' },
          { id: 'on_trip', label: 'On Trip' },
          { id: 'offline', label: 'Offline' },
        ]}
        activeFilter={statusFilter}
        onFilterChange={setStatusFilter}
      />

      <div className="glass-card" style={{ padding: '6px 16px 16px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
          <thead>
            <tr>
              <th style={tableHeaderStyle}>Driver</th>
              <th style={tableHeaderStyle}>Vehicle</th>
              <th style={tableHeaderStyle}>Service & Region</th>
              <th style={tableHeaderStyle}>Rating & Runs</th>
              <th style={tableHeaderStyle}>Month Earnings</th>
              <th style={tableHeaderStyle}>Status</th>
              <th style={tableHeaderStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((drv) => (
              <tr
                key={drv.id}
                onClick={() => setSelected(drv)}
                style={rowStyle}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.65)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <td style={{ padding: '13px 14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '10px',
                        background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
                        color: '#0369a1',
                        fontWeight: 700,
                        fontSize: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {getInitials(drv.name)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: '#0f172a' }}>{drv.name}</div>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>{drv.phone}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '13px 14px', color: '#334155', fontWeight: 500 }}>{drv.vehicle}</td>
                <td style={{ padding: '13px 14px' }}>
                  <span
                    style={{
                      background: drv.service === 'school' ? '#fef3c7' : drv.service === 'driver' ? '#ecfdf5' : '#f1f5f9',
                      color: drv.service === 'school' ? '#b45309' : drv.service === 'driver' ? '#047857' : '#334155',
                      padding: '3px 9px',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: 600,
                      textTransform: 'capitalize',
                    }}
                  >
                    {drv.service}
                  </span>
                  <span style={{ marginLeft: '6px', fontSize: '12px', color: '#64748b' }}>{drv.region}</span>
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>
                    <span style={{ color: '#f59e0b' }}>★</span> {drv.rating}
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>{drv.completedRuns} runs</div>
                </td>
                <td style={{ padding: '13px 14px', fontWeight: 600, color: '#0f172a' }}>
                  ₹{drv.earningsMonth.toLocaleString('en-IN')}
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <span style={badgeStyle(drv.status)}>• {drv.status.replace('_', ' ')}</span>
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <ActionMenu
                    isOpen={openMenuId === drv.id}
                    onToggle={() => setOpenMenuId(openMenuId === drv.id ? null : drv.id)}
                    onView={() => { setOpenMenuId(null); setSelected(drv); }}
                    editLabel="Edit Driver"
                    onEdit={() => { setOpenMenuId(null); setSelected(drv); }}
                    deleteLabel="Remove Driver"
                    onDelete={() => {
                      setOpenMenuId(null);
                      alert(`Removed ${drv.name} from active fleet`);
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <TableFooter count={filtered.length} />
      </div>

      <SlideOverDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        badge={`${selected?.service || ''} • ${selected?.region || ''}`}
        title={selected?.name || ''}
        subtitle={selected?.vehicle || ''}
        stats={
          selected
            ? [
                { label: 'Rating', value: `★ ${selected.rating}` },
                { label: 'Runs', value: selected.completedRuns },
                { label: 'Earnings', value: `₹${(selected.earningsMonth / 1000).toFixed(1)}K`, color: '#16a34a' },
              ]
            : []
        }
        details={
          selected
            ? [
                { label: 'Phone', value: selected.phone },
                { label: 'Status', value: selected.status.replace('_', ' ').toUpperCase() },
                ...selected.documents.map((doc) => ({
                  label: doc.title,
                  value: `${doc.status.toUpperCase()} (${doc.expiry})`,
                })),
              ]
            : []
        }
      />
    </div>
  );
}

/* 3. COMPLIANCE & DOCS TABLE + SLIDER */
export function DocsView({ drivers, onUpdateDocStatus }) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const allDocs = [];
  drivers.forEach((d) => {
    d.documents.forEach((doc) => {
      allDocs.push({ ...doc, driverId: d.id, driverName: d.name, vehicle: d.vehicle });
    });
  });

  const filtered = allDocs.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.driverName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <TableSearchHeader
        title="Compliance & Documents"
        subtitle="Click any document row to inspect expiry and approve or verify."
        search={search}
        onSearch={setSearch}
        placeholder="Search document or driver name..."
      />

      <div className="glass-card" style={{ padding: '8px 16px 16px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
          <thead>
            <tr>
              <th style={tableHeaderStyle}>Document</th>
              <th style={tableHeaderStyle}>Driver</th>
              <th style={tableHeaderStyle}>Expiry</th>
              <th style={tableHeaderStyle}>Status</th>
              <th style={tableHeaderStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((doc) => (
              <tr
                key={`${doc.driverId}-${doc.id}`}
                onClick={() => setSelected(doc)}
                style={rowStyle}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.6)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <td style={{ padding: '13px 14px', fontWeight: 600, color: '#111827' }}>{doc.title}</td>
                <td style={{ padding: '13px 14px' }}>
                  <div>{doc.driverName}</div>
                  <div style={{ fontSize: '11px', color: '#6b7280' }}>{doc.vehicle}</div>
                </td>
                <td style={{ padding: '13px 14px' }}>{doc.expiry}</td>
                <td style={{ padding: '13px 14px' }}>
                  <span style={badgeStyle(doc.status)}>• {doc.status}</span>
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <ActionMenu
                    isOpen={openMenuId === doc.id}
                    onToggle={() => setOpenMenuId(openMenuId === doc.id ? null : doc.id)}
                    onView={() => { setOpenMenuId(null); setSelected(doc); }}
                    editLabel={doc.status !== 'approved' ? 'Approve Doc' : 'Inspect Doc'}
                    onEdit={() => {
                      setOpenMenuId(null);
                      if (doc.status !== 'approved') onUpdateDocStatus(doc.driverId, doc.id, 'approved');
                      else setSelected(doc);
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <TableFooter count={filtered.length} />
      </div>

      <SlideOverDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        badge="Driver Compliance"
        title={selected?.title || ''}
        subtitle={selected ? `${selected.driverName} • ${selected.vehicle}` : ''}
        stats={
          selected
            ? [
                { label: 'Status', value: selected.status.toUpperCase() },
                { label: 'Expiry', value: selected.expiry },
              ]
            : []
        }
        details={
          selected
            ? [
                { label: 'Driver Name', value: selected.driverName },
                { label: 'Vehicle', value: selected.vehicle },
                { label: 'Remarks', value: selected.reason || 'Verified' },
              ]
            : []
        }
        primaryAction={
          selected && selected.status !== 'approved'
            ? {
                label: 'Approve Document',
                color: '#16a34a',
                onClick: () => {
                  onUpdateDocStatus(selected.driverId, selected.id, 'approved');
                  setSelected({ ...selected, status: 'approved', reason: '' });
                },
              }
            : null
        }
      />
    </div>
  );
}

/* 4. CUSTOMERS & PASSES TABLE + SLIDER */
export function CustomersView({ customers, onRenewPass }) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.guardianOrCompany.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <TableSearchHeader
        title="Customers & Passes"
        subtitle="Click any customer row to view pass validity, attendance, and renew expiring passes."
        search={search}
        onSearch={setSearch}
        placeholder="Search student, commuter, or company..."
      />

      <div className="glass-card" style={{ padding: '8px 16px 16px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
          <thead>
            <tr>
              <th style={tableHeaderStyle}>Passenger</th>
              <th style={tableHeaderStyle}>Guardian / Company</th>
              <th style={tableHeaderStyle}>Pass Plan</th>
              <th style={tableHeaderStyle}>Attendance</th>
              <th style={tableHeaderStyle}>Status</th>
              <th style={tableHeaderStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr
                key={c.id}
                onClick={() => setSelected(c)}
                style={rowStyle}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.6)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <td style={{ padding: '13px 14px' }}>
                  <div style={{ fontWeight: 600, color: '#111827' }}>{c.name}</div>
                  <div style={{ fontSize: '11px', color: '#6b7280' }}>{c.meta}</div>
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <div>{c.guardianOrCompany}</div>
                  <div style={{ fontSize: '11px', color: '#9ca3af' }}>{c.phone}</div>
                </td>
                <td style={{ padding: '13px 14px', textTransform: 'capitalize' }}>
                  {c.passType} (₹{c.amount.toLocaleString('en-IN')})
                </td>
                <td style={{ padding: '13px 14px', fontWeight: 600 }}>{c.attendanceRate}%</td>
                <td style={{ padding: '13px 14px' }}>
                  <span style={badgeStyle(c.passStatus)}>
                    • {c.passStatus} ({c.daysLeft}d)
                  </span>
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <ActionMenu
                    isOpen={openMenuId === c.id}
                    onToggle={() => setOpenMenuId(openMenuId === c.id ? null : c.id)}
                    onView={() => { setOpenMenuId(null); setSelected(c); }}
                    editLabel={c.passStatus === 'expiring' ? 'Renew Pass' : 'View Pass'}
                    onEdit={() => {
                      setOpenMenuId(null);
                      if (c.passStatus === 'expiring') onRenewPass(c.id);
                      else setSelected(c);
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <TableFooter count={filtered.length} />
      </div>

      <SlideOverDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        badge={`${selected?.service || ''} Pass`}
        title={selected?.name || ''}
        subtitle={selected?.meta || ''}
        stats={
          selected
            ? [
                { label: 'Pass Plan', value: selected.passType.toUpperCase() },
                { label: 'Days Left', value: `${selected.daysLeft}d` },
                { label: 'Attendance', value: `${selected.attendanceRate}%`, color: '#16a34a' },
              ]
            : []
        }
        details={
          selected
            ? [
                { label: 'Guardian / Company', value: selected.guardianOrCompany },
                { label: 'Phone', value: selected.phone },
                { label: 'Amount Paid', value: `₹${selected.amount.toLocaleString('en-IN')}` },
                { label: 'Pass Status', value: selected.passStatus.toUpperCase() },
              ]
            : []
        }
        primaryAction={
          selected && selected.passStatus === 'expiring'
            ? {
                label: 'Renew Pass (+30 Days)',
                color: '#16a34a',
                onClick: () => {
                  onRenewPass(selected.id);
                  setSelected({ ...selected, passStatus: 'active', daysLeft: 30 });
                },
              }
            : null
        }
      />
    </div>
  );
}

/* 5. HUBS & PICKUPS TABLE + SLIDER */
export function HubsView({ hubs }) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const filtered = hubs.filter(
    (h) =>
      h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.region.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <TableSearchHeader
        title="Hubs & Pickup Points"
        subtitle="Click any hub row to inspect active riders, walk distance, and landmark."
        search={search}
        onSearch={setSearch}
        placeholder="Search hub name or region..."
      />

      <div className="glass-card" style={{ padding: '8px 16px 16px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
          <thead>
            <tr>
              <th style={tableHeaderStyle}>Hub Name</th>
              <th style={tableHeaderStyle}>Region</th>
              <th style={tableHeaderStyle}>Walk Distance</th>
              <th style={tableHeaderStyle}>Active Riders</th>
              <th style={tableHeaderStyle}>Type</th>
              <th style={tableHeaderStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((h) => (
              <tr
                key={h.id}
                onClick={() => setSelected(h)}
                style={rowStyle}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.6)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <td style={{ padding: '13px 14px' }}>
                  <div style={{ fontWeight: 600, color: '#111827' }}>{h.name}</div>
                  <div style={{ fontSize: '11px', color: '#6b7280' }}>{h.landmark}</div>
                </td>
                <td style={{ padding: '13px 14px' }}>{h.region}</td>
                <td style={{ padding: '13px 14px' }}>
                  {h.distanceMeters > 0 ? `${h.distanceMeters}m (${h.walkMinutes} min)` : 'Doorstep'}
                </td>
                <td style={{ padding: '13px 14px', fontWeight: 600 }}>{h.activeRiders}</td>
                <td style={{ padding: '13px 14px' }}>
                  <span style={badgeStyle(h.type)}>• {h.type}</span>
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <ActionMenu
                    isOpen={openMenuId === h.id}
                    onToggle={() => setOpenMenuId(openMenuId === h.id ? null : h.id)}
                    onView={() => { setOpenMenuId(null); setSelected(h); }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <TableFooter count={filtered.length} />
      </div>

      <SlideOverDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        badge={selected?.region || ''}
        title={selected?.name || ''}
        subtitle={selected?.landmark || ''}
        stats={
          selected
            ? [
                { label: 'Active Riders', value: selected.activeRiders },
                { label: 'Walk Time', value: `${selected.walkMinutes} min` },
                { label: 'Type', value: selected.type.toUpperCase() },
              ]
            : []
        }
        details={
          selected
            ? [
                { label: 'Region', value: selected.region },
                { label: 'Distance', value: `${selected.distanceMeters} meters` },
                { label: 'Landmark', value: selected.landmark },
              ]
            : []
        }
      />
    </div>
  );
}

/* 6. DRIVER RENT BOOKINGS TABLE + SLIDER */
export function RentView({ rentBookings, onUpdateBookingStatus }) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const filtered = rentBookings.filter(
    (b) =>
      b.customerName.toLowerCase().includes(search.toLowerCase()) ||
      b.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <TableSearchHeader
        title="Driver Rent Bookings"
        subtitle="Click any booking row to inspect chauffeur details and assign drivers."
        search={search}
        onSearch={setSearch}
        placeholder="Search customer or location..."
      />

      <div className="glass-card" style={{ padding: '8px 16px 16px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
          <thead>
            <tr>
              <th style={tableHeaderStyle}>Customer & Car</th>
              <th style={tableHeaderStyle}>Location</th>
              <th style={tableHeaderStyle}>Schedule</th>
              <th style={tableHeaderStyle}>Driver</th>
              <th style={tableHeaderStyle}>Pay</th>
              <th style={tableHeaderStyle}>Status</th>
              <th style={tableHeaderStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <tr
                key={b.id}
                onClick={() => setSelected(b)}
                style={rowStyle}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.6)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <td style={{ padding: '13px 14px' }}>
                  <div style={{ fontWeight: 600, color: '#111827' }}>{b.customerName}</div>
                  <div style={{ fontSize: '11px', color: '#6b7280' }}>{b.carModel}</div>
                </td>
                <td style={{ padding: '13px 14px' }}>{b.location}</td>
                <td style={{ padding: '13px 14px' }}>
                  <div>{b.date}, {b.time}</div>
                  <div style={{ fontSize: '11px', color: '#9ca3af' }}>{b.durationLabel}</div>
                </td>
                <td style={{ padding: '13px 14px' }}>{b.driverName}</td>
                <td style={{ padding: '13px 14px', fontWeight: 600 }}>₹{b.estimatedPay.toLocaleString('en-IN')}</td>
                <td style={{ padding: '13px 14px' }}>
                  <span style={badgeStyle(b.status)}>• {b.status.replace('_', ' ')}</span>
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <ActionMenu
                    isOpen={openMenuId === b.id}
                    onToggle={() => setOpenMenuId(openMenuId === b.id ? null : b.id)}
                    onView={() => { setOpenMenuId(null); setSelected(b); }}
                    editLabel={b.status === 'offer' ? 'Assign Driver' : 'View Booking'}
                    onEdit={() => {
                      setOpenMenuId(null);
                      if (b.status === 'offer') onUpdateBookingStatus(b.id, 'accepted', 'Vikram Singh');
                      else setSelected(b);
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <TableFooter count={filtered.length} />
      </div>

      <SlideOverDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        badge="Driver Rent"
        title={selected ? `${selected.customerName} • ${selected.carModel}` : ''}
        subtitle={selected?.location || ''}
        stats={
          selected
            ? [
                { label: 'Estimated Pay', value: `₹${selected.estimatedPay.toLocaleString('en-IN')}`, color: '#16a34a' },
                { label: 'Duration', value: selected.durationLabel.split('•')[0].trim() },
                { label: 'Status', value: selected.status.replace('_', ' ').toUpperCase() },
              ]
            : []
        }
        details={
          selected
            ? [
                { label: 'Customer Phone', value: selected.phone },
                { label: 'Schedule', value: `${selected.date}, ${selected.time}` },
                { label: 'Assigned Driver', value: selected.driverName },
              ]
            : []
        }
        primaryAction={
          selected && selected.status === 'offer'
            ? {
                label: 'Assign Vikram Singh',
                color: '#111827',
                onClick: () => {
                  onUpdateBookingStatus(selected.id, 'accepted', 'Vikram Singh');
                  setSelected({ ...selected, status: 'accepted', driverName: 'Vikram Singh' });
                },
              }
            : null
        }
      />
    </div>
  );
}

export function SimplePlaceholderView({ title, description }) {
  return (
    <div className="glass-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px', fontWeight: 600, color: '#111827' }}>
        <ShieldCheck size={20} color="#2563eb" />
        {title}
      </div>
      <p style={{ fontSize: '13.5px', color: '#6b7280' }}>{description}</p>
    </div>
  );
}

/* 7. NEW CAPTAIN REGISTRATIONS TABLE + SLIDER */
export function RegistrationsView({ registrations, onVerifyCaptain }) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = registrations.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.vehicleNumber.toLowerCase().includes(search.toLowerCase()) ||
      r.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <TableSearchHeader
        title="New Captain Registrations"
        subtitle="Verify newly registered captains from the app. Once verified, they move to Drivers & Fleet."
        search={search}
        onSearch={setSearch}
        placeholder="Search captain name, plate, or city..."
      />

      <div className="glass-card" style={{ padding: '6px 16px 16px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
          <thead>
            <tr>
              <th style={tableHeaderStyle}>Captain</th>
              <th style={tableHeaderStyle}>Vehicle & Seats</th>
              <th style={tableHeaderStyle}>City / Region</th>
              <th style={tableHeaderStyle}>Language</th>
              <th style={tableHeaderStyle}>Docs</th>
              <th style={tableHeaderStyle}>Status</th>
              <th style={tableHeaderStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ padding: '24px', textAlign: 'center', color: '#64748b' }}>
                  All new captain registrations have been verified!
                </td>
              </tr>
            ) : (
              filtered.map((reg) => (
                <tr
                  key={reg.id}
                  onClick={() => setSelected(reg)}
                  style={rowStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.65)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <td style={{ padding: '13px 14px' }}>
                    <div style={{ fontWeight: 600, color: '#0f172a' }}>{reg.name}</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>{reg.phone} • {reg.submittedAt}</div>
                  </td>
                  <td style={{ padding: '13px 14px' }}>
                    <div style={{ fontWeight: 500, color: '#0f172a' }}>{reg.vehicleNumber}</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>{reg.vehicleType} • {reg.seats} Seats</div>
                  </td>
                  <td style={{ padding: '13px 14px' }}>{reg.city}</td>
                  <td style={{ padding: '13px 14px' }}>{reg.language}</td>
                  <td style={{ padding: '13px 14px', fontWeight: 600 }}>{reg.docsUploaded}</td>
                  <td style={{ padding: '13px 14px' }}>
                    <span style={badgeStyle(reg.status)}>• {reg.status}</span>
                  </td>
                  <td style={{ padding: '13px 14px', color: '#64748b' }}>
                    <MoreVertical size={15} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        <TableFooter count={filtered.length} />
      </div>

      <SlideOverDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        badge="New Registration"
        title={selected?.name || ''}
        subtitle={selected ? `${selected.vehicleType} • ${selected.vehicleNumber}` : ''}
        stats={
          selected
            ? [
                { label: 'Vehicle', value: selected.vehicleType },
                { label: 'Seats', value: selected.seats },
                { label: 'Docs', value: selected.docsUploaded },
              ]
            : []
        }
        details={
          selected
            ? [
                { label: 'Phone', value: selected.phone },
                { label: 'City / Region', value: selected.city },
                { label: 'Preferred Language', value: selected.language },
                { label: 'Submitted', value: selected.submittedAt },
              ]
            : []
        }
        primaryAction={
          selected
            ? {
                label: 'Verify & Move to Drivers',
                color: '#16a34a',
                onClick: () => {
                  onVerifyCaptain(selected.id);
                  setSelected(null);
                },
              }
            : null
        }
      />
    </div>
  );
}

/* 8. APP TRAINING BOOKINGS TABLE + SLIDER */
export function TrainingView({ trainings, onCompleteTraining }) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const filtered = trainings.filter(
    (t) =>
      t.driverName.toLowerCase().includes(search.toLowerCase()) ||
      t.topic.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <TableSearchHeader
        title="App Training Bookings"
        subtitle="Drivers who booked 1-on-1 onboarding & app training from the Driver App."
        search={search}
        onSearch={setSearch}
        placeholder="Search driver or training topic..."
      />

      <div className="glass-card" style={{ padding: '6px 16px 16px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
          <thead>
            <tr>
              <th style={tableHeaderStyle}>Driver</th>
              <th style={tableHeaderStyle}>Training Topic</th>
              <th style={tableHeaderStyle}>Language</th>
              <th style={tableHeaderStyle}>Requested Slot</th>
              <th style={tableHeaderStyle}>Status</th>
              <th style={tableHeaderStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr
                key={t.id}
                onClick={() => setSelected(t)}
                style={rowStyle}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.65)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <td style={{ padding: '13px 14px' }}>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>{t.driverName}</div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>{t.phone}</div>
                </td>
                <td style={{ padding: '13px 14px' }}>{t.topic}</td>
                <td style={{ padding: '13px 14px' }}>{t.language}</td>
                <td style={{ padding: '13px 14px', fontWeight: 500 }}>{t.slot}</td>
                <td style={{ padding: '13px 14px' }}>
                  <span style={badgeStyle(t.status === 'scheduled' ? 'pending' : 'completed')}>
                    • {t.status}
                  </span>
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <ActionMenu
                    isOpen={openMenuId === t.id}
                    onToggle={() => setOpenMenuId(openMenuId === t.id ? null : t.id)}
                    onView={() => { setOpenMenuId(null); setSelected(t); }}
                    editLabel={t.status !== 'completed' ? 'Mark Completed' : 'View Training'}
                    onEdit={() => {
                      setOpenMenuId(null);
                      if (t.status !== 'completed') onCompleteTraining(t.id);
                      else setSelected(t);
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <TableFooter count={filtered.length} />
      </div>

      <SlideOverDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        badge="App Training"
        title={selected?.driverName || ''}
        subtitle={selected?.topic || ''}
        details={
          selected
            ? [
                { label: 'Phone', value: selected.phone },
                { label: 'Language', value: selected.language },
                { label: 'Slot', value: selected.slot },
                { label: 'Status', value: selected.status.toUpperCase() },
              ]
            : []
        }
        primaryAction={
          selected && selected.status !== 'completed'
            ? {
                label: 'Mark Training Completed',
                color: '#16a34a',
                onClick: () => {
                  onCompleteTraining(selected.id);
                  setSelected({ ...selected, status: 'completed' });
                },
              }
            : null
        }
      />
    </div>
  );
}

/* 9. LIVE RIDE REQUESTS (ONE-DAY vs SUBSCRIPTION) TABLE + SLIDER */
export function RideRequestsView({ requests, onAssignDriver }) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const filtered = requests.filter((r) => {
    const matchesSearch =
      r.pickup.toLowerCase().includes(search.toLowerCase()) ||
      r.drop.toLowerCase().includes(search.toLowerCase()) ||
      r.driverName.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || r.bookingType === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <TableSearchHeader
        title="Live Ride Requests"
        subtitle="Track incoming One-Day & Subscription ride requests sent to nearby drivers."
        search={search}
        onSearch={setSearch}
        placeholder="Search pickup, drop, or driver..."
        filters={[
          { id: 'all', label: `All (${requests.length})` },
          { id: 'One-Day', label: 'One-Day' },
          { id: 'Subscription', label: 'Subscription' },
        ]}
        activeFilter={typeFilter}
        onFilterChange={setTypeFilter}
      />

      <div className="glass-card" style={{ padding: '6px 16px 16px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
          <thead>
            <tr>
              <th style={tableHeaderStyle}>Pickup → Drop</th>
              <th style={tableHeaderStyle}>Type & Plan</th>
              <th style={tableHeaderStyle}>Pax & Time</th>
              <th style={tableHeaderStyle}>Fare</th>
              <th style={tableHeaderStyle}>Driver</th>
              <th style={tableHeaderStyle}>Status</th>
              <th style={tableHeaderStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((req) => (
              <tr
                key={req.id}
                onClick={() => setSelected(req)}
                style={rowStyle}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.65)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <td style={{ padding: '13px 14px' }}>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>
                    {req.pickup} → {req.drop}
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>
                    {req.distanceKm} km • {req.service.toUpperCase()}
                  </div>
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <span
                    style={{
                      background: req.bookingType === 'Subscription' ? '#e0e7ff' : '#fef3c7',
                      color: req.bookingType === 'Subscription' ? '#4338ca' : '#b45309',
                      padding: '3px 9px',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: 600,
                    }}
                  >
                    {req.bookingType}
                  </span>
                  <div style={{ fontSize: '11px', color: '#64748b', marginTop: '3px' }}>{req.planLabel}</div>
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <div>{req.pax} Pax</div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>{req.time}</div>
                </td>
                <td style={{ padding: '13px 14px', fontWeight: 700, color: '#0f172a' }}>₹{req.fare}</td>
                <td style={{ padding: '13px 14px' }}>{req.driverName}</td>
                <td style={{ padding: '13px 14px' }}>
                  <span style={badgeStyle(req.status)}>• {req.status}</span>
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <ActionMenu
                    isOpen={openMenuId === req.id}
                    onToggle={() => setOpenMenuId(openMenuId === req.id ? null : req.id)}
                    onView={() => { setOpenMenuId(null); setSelected(req); }}
                    editLabel={req.status === 'pending' ? 'Dispatch Driver' : 'View Request'}
                    onEdit={() => {
                      setOpenMenuId(null);
                      if (req.status === 'pending') onAssignDriver(req.id, 'Vikram Singh');
                      else setSelected(req);
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <TableFooter count={filtered.length} />
      </div>

      <SlideOverDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        badge={selected ? `${selected.bookingType} • ${selected.service.toUpperCase()}` : ''}
        title={selected ? `${selected.pickup} → ${selected.drop}` : ''}
        subtitle={selected ? `${selected.planLabel} • ${selected.time}` : ''}
        stats={
          selected
            ? [
                { label: 'Fare', value: `₹${selected.fare}`, color: '#16a34a' },
                { label: 'Distance', value: `${selected.distanceKm} km` },
                { label: 'Passengers', value: selected.pax },
              ]
            : []
        }
        details={
          selected
            ? [
                { label: 'Booking Type', value: `${selected.bookingType} (${selected.planLabel})` },
                { label: 'Assigned Driver', value: selected.driverName },
                { label: 'Status', value: selected.status.toUpperCase() },
              ]
            : []
        }
        primaryAction={
          selected && selected.status === 'pending'
            ? {
                label: 'Dispatch to Vikram Singh',
                color: '#0f172a',
                onClick: () => {
                  onAssignDriver(selected.id, 'Vikram Singh');
                  setSelected({ ...selected, status: 'accepted', driverName: 'Vikram Singh' });
                },
              }
            : null
        }
      />
    </div>
  );
}

/* 10. PER-ROUTE PROFIT & PAYOUTS UI */
export function ProfitAndPayoutsView({ runs }) {
  const [selected, setSelected] = useState(null);

  const rows = runs.map((r) => {
    const perRideRev = r.service === 'school' ? 38 : 30;
    const estRunRev = r.boarded * perRideRev;
    const driverPayout = r.service === 'school' ? 450 : 620;
    const net = estRunRev - driverPayout;
    return { ...r, perRideRev, estRunRev, driverPayout, net };
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <h1 style={{ fontSize: '21px', fontWeight: 700, color: '#0f172a', letterSpacing: '-0.3px' }}>
          Per-Route Profit & Payouts
        </h1>
        <p style={{ fontSize: '12.5px', color: '#64748b', marginTop: '3px' }}>
          Compare pass revenue per run against fixed driver payouts (School ₹450 • Office ₹620) to flag loss-making routes.
        </p>
      </div>

      <div className="glass-card" style={{ padding: '6px 16px 16px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
          <thead>
            <tr>
              <th style={tableHeaderStyle}>Route</th>
              <th style={tableHeaderStyle}>Occupancy</th>
              <th style={tableHeaderStyle}>Pass Rev / Run</th>
              <th style={tableHeaderStyle}>Driver Payout</th>
              <th style={tableHeaderStyle}>Net Profit / Loss</th>
              <th style={tableHeaderStyle}>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr
                key={r.id}
                onClick={() => setSelected(r)}
                style={rowStyle}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.65)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <td style={{ padding: '13px 14px' }}>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>{r.startLocation} → {r.endLocation}</div>
                  <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'capitalize' }}>{r.service} • {r.driverName}</div>
                </td>
                <td style={{ padding: '13px 14px', fontWeight: 600 }}>{r.boarded}/{r.capacity} seats</td>
                <td style={{ padding: '13px 14px' }}>₹{r.estRunRev} (₹{r.perRideRev}/rider)</td>
                <td style={{ padding: '13px 14px', fontWeight: 600 }}>₹{r.driverPayout}</td>
                <td style={{ padding: '13px 14px', fontWeight: 700, color: r.net < 0 ? '#dc2626' : '#16a34a' }}>
                  {r.net < 0 ? `-₹${Math.abs(r.net)}` : `+₹${r.net}`}
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <span style={badgeStyle(r.net < 0 ? 'expiring' : 'approved')}>
                    • {r.net < 0 ? 'Loss-Making' : 'Profitable'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <TableFooter count={rows.length} />
      </div>

      <SlideOverDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        badge="Route Economics"
        title={selected ? `${selected.startLocation} → ${selected.endLocation}` : ''}
        subtitle={selected ? `${selected.service.toUpperCase()} • ${selected.driverName}` : ''}
        stats={
          selected
            ? [
                { label: 'Est. Rev/Run', value: `₹${selected.estRunRev}` },
                { label: 'Driver Payout', value: `₹${selected.driverPayout}` },
                {
                  label: 'Net / Run',
                  value: selected.net < 0 ? `-₹${Math.abs(selected.net)}` : `+₹${selected.net}`,
                  color: selected.net < 0 ? '#dc2626' : '#16a34a',
                },
              ]
            : []
        }
        details={
          selected
            ? [
                { label: 'Occupancy', value: `${selected.boarded} / ${selected.capacity} seats` },
                { label: 'Pass Rate / Ride', value: `₹${selected.perRideRev}` },
                { label: 'Recommendation', value: selected.net < 0 ? 'Increase pass price or use higher-capacity vehicle' : 'Healthy margin' },
              ]
            : []
        }
      />
    </div>
  );
}

/* 11. SAFETY & SOS QUEUE UI */
export function SafetySosView() {
  const [alerts, setAlerts] = useState([
    {
      id: 'sos-1',
      type: 'SOS Triggered',
      user: 'Aarav Sharma (Parent: Rajesh)',
      route: 'Sector 15 → DPS Faridabad',
      driver: 'Rajesh Kumar',
      time: '2 mins ago',
      status: 'pending',
    },
    {
      id: 'sos-2',
      type: 'Overspeeding (68 km/h)',
      user: 'System Telemetry',
      route: 'Sector 62 → CyberHub',
      driver: 'Suresh Yadav',
      time: '18 mins ago',
      status: 'approved',
    },
  ]);

  const handleResolve = (id) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status: 'approved' } : a)));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <h1 style={{ fontSize: '21px', fontWeight: 700, color: '#0f172a', letterSpacing: '-0.3px' }}>
          Safety & SOS Queue
        </h1>
        <p style={{ fontSize: '12.5px', color: '#64748b', marginTop: '3px' }}>
          Real-time SOS alerts, overspeeding telemetry, and parent safety notifications.
        </p>
      </div>

      <div className="glass-card" style={{ padding: '6px 16px 16px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
          <thead>
            <tr>
              <th style={tableHeaderStyle}>Alert</th>
              <th style={tableHeaderStyle}>Route & Driver</th>
              <th style={tableHeaderStyle}>Time</th>
              <th style={tableHeaderStyle}>Status</th>
              <th style={tableHeaderStyle}>Action</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((al) => (
              <tr key={al.id} style={rowStyle}>
                <td style={{ padding: '13px 14px' }}>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>{al.type}</div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>{al.user}</div>
                </td>
                <td style={{ padding: '13px 14px' }}>
                  <div>{al.route}</div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>Driver: {al.driver}</div>
                </td>
                <td style={{ padding: '13px 14px' }}>{al.time}</td>
                <td style={{ padding: '13px 14px' }}>
                  <span style={badgeStyle(al.status === 'pending' ? 'expiring' : 'approved')}>
                    • {al.status === 'pending' ? 'Open SOS' : 'Resolved'}
                  </span>
                </td>
                <td style={{ padding: '13px 14px' }}>
                  {al.status === 'pending' ? (
                    <button
                      onClick={() => handleResolve(al.id)}
                      style={{
                        background: '#dc2626',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '6px 12px',
                        fontSize: '11.5px',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      Acknowledge & Resolve
                    </button>
                  ) : (
                    <span style={{ fontSize: '12px', color: '#64748b' }}>Closed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <TableFooter count={alerts.length} />
      </div>
    </div>
  );
}
