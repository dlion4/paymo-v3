import React from 'react';
import {
  LayoutDashboard, ArrowLeftRight, Users, Building2, Receipt,
  BarChart3, Shield, Settings, HelpCircle, ChevronRight, Search,
  Bell, Mail, Plus, Globe
} from 'lucide-react';
import { adminUser, systemStatus } from '../data/mockData';

type LayoutProps = {
  activeNav: string;
  onNavChange: (id: string) => void;
  onSearch: (q: string) => void;
  onOpenNotifs: () => void;
  onOpenMessages: () => void;
  onOpenProfile: () => void;
  onOpenHelp: () => void;
  notifCount: number;
  msgCount: number;
};

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'transfers', icon: ArrowLeftRight, label: 'Transfers', active: true, badge: true },
  { id: 'customers', icon: Users, label: 'Customers' },
  { id: 'banks', icon: Building2, label: 'Banks & Nostros' },
  { id: 'rails', icon: Globe, label: 'Payment Rails' },
  { id: 'reports', icon: Receipt, label: 'Reports' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics' },
  { id: 'compliance', icon: Shield, label: 'Compliance', badge: true },
  { id: 'settings', icon: Settings, label: 'Settings' },
  { id: 'help', icon: HelpCircle, label: 'Help' },
];

export const Sidebar: React.FC<{ activeNav: string; onNavChange: (id: string) => void }> = ({ activeNav, onNavChange }) => (
  <aside className="pm-sidebar">
    <div className="pm-sidebar-logo">P</div>
    <nav className="pm-sidebar-nav">
      {navItems.map((it) => (
        <button
          key={it.id}
          className={`pm-nav-item ${activeNav === it.id ? 'active' : ''}`}
          onClick={() => onNavChange(it.id)}
          title={it.label}
        >
          <it.icon />
          {it.badge && activeNav !== it.id && <span className="badge-dot" />}
        </button>
      ))}
    </nav>
    <div style={{ padding: '0 12px', marginTop: 'auto', width: '100%' }}>
      <button className="pm-nav-item" title="Expand">
        <ChevronRight />
      </button>
    </div>
  </aside>
);

export const Header: React.FC<LayoutProps> = ({
  onSearch, onOpenNotifs, onOpenMessages, onOpenProfile, onOpenHelp, notifCount, msgCount,
}) => (
  <header className="pm-header">
    <div className="pm-header-title">
      <h1>Transfer Overview</h1>
      <p>Real-time money movement across your connected banks</p>
    </div>

    <div className="pm-header-search">
      <Search />
      <input
        type="text"
        placeholder="Search transactions, customers, references…"
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>

    <div className="pm-header-actions">
      {systemStatus.allNormal && (
        <div className="pm-system-status">
          <span className="dot" />
          All systems normal
        </div>
      )}
      <button className="pm-header-btn" onClick={onOpenMessages} title="Messages">
        <Mail />
        {msgCount > 0 && <span className="counter">{msgCount}</span>}
      </button>
      <button className="pm-header-btn" onClick={onOpenNotifs} title="Notifications">
        <Bell />
        {notifCount > 0 && <span className="counter">{notifCount}</span>}
      </button>
      <button className="pm-header-btn" title="Quick actions">
        <Plus />
      </button>
      <button className="pm-profile-btn" onClick={onOpenProfile}>
        <div className="pm-avatar">{adminUser.initials}</div>
        <div className="pm-profile-info">
          <div className="name">{adminUser.name}</div>
          <div className="role">{adminUser.role}</div>
        </div>
      </button>
      <button className="pm-header-btn" onClick={onOpenHelp} title="Help & docs">
        <HelpCircle />
      </button>
    </div>
  </header>
);
