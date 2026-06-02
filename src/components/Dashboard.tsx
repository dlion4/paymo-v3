import React, { useState, useEffect } from 'react';
import {
  TrendingUp, Zap, Clock, Building2, Activity,
  Filter, Download, RefreshCw, ChevronRight, AlertTriangle,
  Info, CheckCircle, XCircle, Send, FileUp, Calendar,
  FileText, AlertCircle, ArrowUpRight, Eye, MoreHorizontal, Search,
  ArrowRight, DollarSign, TrendingUp as TrendUp, ShieldCheck,
  ChevronLeft, Globe, Settings, Plus
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';
import {
  tickerItems, kpiMetrics, rails, liquidityItems, pendingQueue,
  attentionItems, banks, recentTransactions, volumeChartData,
  railSuccessData, revenueMetrics, fxRates, reportTemplates,
  systemStatus
} from '../data/mockData';

type DashboardProps = {
  onOpenModal: (modalId: string, payload?: any) => void;
};

// ---------- KPI Section ----------
const KPICards: React.FC<DashboardProps> = ({ onOpenModal }) => (
  <div className="pm-kpi-grid">
    <div className="pm-kpi-main">
      <div className="pm-kpi-label">
        <span>Total Balance · All Currencies</span>
        <span className="flag">💳</span>
      </div>
      <div className="pm-kpi-amount">${kpiMetrics.totalBalance.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
      <div className="pm-kpi-meta">
        <span className="currencies">USD · EUR · KES · GBP</span>
        <span className="change">
          <TrendingUp size={12} />
          +{kpiMetrics.totalBalance.change}% this week
        </span>
      </div>
      <div className="pm-kpi-sub-row">
        <div className="pm-kpi-sub">
          <div className="label">Available</div>
          <div className="value green">${kpiMetrics.sub.available.value.toLocaleString()}</div>
        </div>
        <div className="pm-kpi-sub">
          <div className="label">Processing</div>
          <div className="value amber">${kpiMetrics.sub.processing.value.toLocaleString()}</div>
        </div>
        <div className="pm-kpi-sub">
          <div className="label">Saved</div>
          <div className="value blue">${kpiMetrics.sub.saved.value.toLocaleString()}</div>
        </div>
      </div>
    </div>

    <div className="pm-kpi-small v1" onClick={() => onOpenModal('volume')} style={{cursor: 'pointer'}}>
      <div className="pm-kpi-icon"><TrendUp /></div>
      <div>
        <div className="pm-kpi-value">${kpiMetrics.volume.amount}{kpiMetrics.volume.unit}</div>
        <div className="pm-kpi-name">Volume Today</div>
      </div>
      <div className="pm-kpi-trend up">
        <TrendingUp size={12} />↑ {kpiMetrics.volume.change}%
      </div>
    </div>

    <div className="pm-kpi-small v2" onClick={() => onOpenModal('success')} style={{cursor: 'pointer'}}>
      <div className="pm-kpi-icon"><CheckCircle /></div>
      <div>
        <div className="pm-kpi-value">{kpiMetrics.success.amount}{kpiMetrics.success.unit}</div>
        <div className="pm-kpi-name">Success Rate</div>
      </div>
      <div className="pm-kpi-trend up">
        <TrendingUp size={12} />↑ {kpiMetrics.success.change}% · Target {kpiMetrics.success.target}%
      </div>
    </div>

    <div className="pm-kpi-small v3" onClick={() => onOpenModal('settlement')} style={{cursor: 'pointer'}}>
      <div className="pm-kpi-icon"><Zap /></div>
      <div>
        <div className="pm-kpi-value">{kpiMetrics.settlement.amount}{kpiMetrics.settlement.unit}</div>
        <div className="pm-kpi-name">Avg Settlement</div>
      </div>
      <div className="pm-kpi-trend neutral">
        <Zap size={12} />Real-time
      </div>
    </div>

    <div className="pm-kpi-small v4" onClick={() => onOpenModal('banks')} style={{cursor: 'pointer'}}>
      <div className="pm-kpi-icon"><Building2 /></div>
      <div>
        <div className="pm-kpi-value">{kpiMetrics.banks.amount}</div>
        <div className="pm-kpi-name">Connected Banks</div>
      </div>
      <div className="pm-kpi-trend up">
        <TrendingUp size={12} />+{kpiMetrics.banks.change} this week
      </div>
    </div>
  </div>
);

// ---------- Live Ticker ----------
const LiveTicker: React.FC<DashboardProps> = ({ onOpenModal }) => {
  const [filter, setFilter] = useState<string>('all');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [tickCount, setTickCount] = useState(0);

  useEffect(() => {
    if (!autoRefresh) return;
    const iv = setInterval(() => setTickCount(c => c + 1), 3000);
    return () => clearInterval(iv);
  }, [autoRefresh]);

  const filters = [
    { id: 'all', label: 'All Rails', count: tickerItems.length },
    { id: 'M-Pesa', label: 'M-Pesa', count: tickerItems.filter(t => t.rail.includes('M-Pesa')).length },
    { id: 'PesaLink', label: 'PesaLink', count: tickerItems.filter(t => t.rail.includes('PesaLink')).length },
    { id: 'RTGS', label: 'RTGS', count: tickerItems.filter(t => t.rail.includes('RTGS')).length },
    { id: 'SWIFT', label: 'SWIFT', count: tickerItems.filter(t => t.rail.includes('SWIFT')).length },
    { id: 'PAPSS', label: 'PAPSS', count: tickerItems.filter(t => t.rail.includes('PAPSS')).length },
  ];

  const filtered = filter === 'all' ? tickerItems : tickerItems.filter(t => t.rail.includes(filter));

  return (
    <div className="pm-card">
      <div className="pm-card-header">
        <div>
          <div className="pm-card-title">
            <Activity />
            Live Transaction Ticker
          </div>
          <div className="pm-card-subtitle">
            <span className="live-dot" style={{display:'inline-block',width:6,height:6,background:'#EF4444',borderRadius:'50%',marginRight:4,animation:'pm-pulse 1.5s infinite'}} />
            Real-time feed · auto-refresh {autoRefresh ? 'ON' : 'OFF'} · Updated {tickCount}×
          </div>
        </div>
        <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
          <button className="pm-btn secondary" onClick={() => setAutoRefresh(a => !a)} style={{padding: '6px 12px', fontSize: 12}}>
            <RefreshCw size={12} style={{animation: autoRefresh ? 'spin 2s linear infinite' : 'none'}} />
            {autoRefresh ? 'Pause' : 'Resume'}
          </button>
          <button className="pm-btn secondary" onClick={() => onOpenModal('exportTicker')} style={{padding: '6px 12px', fontSize: 12}}>
            <Download size={12} /> Export
          </button>
        </div>
      </div>

      <div className="pm-ticker-controls" style={{marginBottom: 16}}>
        <Filter size={14} style={{color: 'var(--pm-muted)'}} />
        {filters.map(f => (
          <button
            key={f.id}
            className={`pm-filter-chip ${filter === f.id ? 'active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
            <span className="count">{f.count}</span>
          </button>
        ))}
      </div>

      <div className="pm-ticker-track">
        {filtered.map(item => (
          <div
            key={item.id}
            className={`pm-ticker-item ${item.status}`}
            onClick={() => onOpenModal('transactionDetail', item)}
          >
            <div className="pm-ticker-row">
              <div className={`pm-ticker-amount ${item.direction}`}>
                {item.direction === 'outgoing' ? '-' : '+'} {item.currency} {item.amount.toLocaleString()}
              </div>
              <span className={`pm-ticker-status ${item.status}`}>{item.status}</span>
            </div>
            <div className="pm-ticker-parties">
              <span>{item.sender}</span>
              <ArrowRight size={10} />
              <span>{item.receiver}</span>
              <span className="rail">{item.rail}</span>
            </div>
            <div className="pm-ticker-meta">
              <span><span className="live-dot" />{item.timestamp}</span>
              <span className="ref">{item.reference}</span>
            </div>
            {item.riskFlag && (
              <div style={{marginTop: 6, fontSize: 10, color: 'var(--pm-danger)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4}}>
                <AlertTriangle size={10} /> Risk flag · High value
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- Attention Panel ----------
const AttentionPanel: React.FC<DashboardProps> = ({ onOpenModal }) => {
  const handlers: Record<string, string> = {
    'a1': 'verifyIdentity',
    'a2': 'viewRecurring',
    'a3': 'fxExchange',
    'a4': 'fundNostro',
  };
  return (
    <div className="pm-card" style={{height: '100%'}}>
      <div className="pm-card-header">
        <div>
          <div className="pm-card-title"><AlertTriangle /> Needs Your Attention</div>
          <div className="pm-card-subtitle">{attentionItems.length} active items</div>
        </div>
        <button className="pm-btn-link" onClick={() => onOpenModal('attentionList')}>View all</button>
      </div>
      <div className="pm-attention-list">
        {attentionItems.map(item => (
          <div key={item.id} className={`pm-attention-item ${item.type}`} onClick={() => onOpenModal(handlers[item.id] || 'genericModal', item)}>
            <div className="pm-attention-icon">
              {item.type === 'warn' && <AlertTriangle />}
              {item.type === 'info' && <Info />}
              {item.type === 'success' && <CheckCircle />}
              {item.type === 'danger' && <XCircle />}
            </div>
            <div className="pm-attention-body">
              <div className="title">{item.title}</div>
              <div className="desc">{item.desc}</div>
            </div>
            <div className="pm-attention-action">
              {item.actionLabel} <ChevronRight size={14} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- Quick Actions ----------
const QuickActions: React.FC<DashboardProps> = ({ onOpenModal }) => {
  const actions = [
    { id: 'newTransfer', icon: Send, name: 'Send Money', desc: 'To person or bank', variant: 'primary' as const, color: 'var(--pm-primary)' },
    { id: 'requestMoney', icon: FileText, name: 'Request Money', desc: 'Get paid instantly', color: 'var(--pm-accent)' },
    { id: 'mpesaSTK', icon: Zap, name: 'M-Pesa STK Push', desc: 'Send payment request to phone', color: '#10B981' },
    { id: 'b2c', icon: DollarSign, name: 'B2C Disbursement', desc: 'Send to M-Pesa number', color: '#059669' },
    { id: 'bulkUpload', icon: FileUp, name: 'Bulk Upload', desc: 'CSV/Excel batch transfers', color: 'var(--pm-info)' },
    { id: 'schedule', icon: Calendar, name: 'Schedule Transfer', desc: 'Recurring or future-dated', color: 'var(--pm-warning)' },
    { id: 'generateReport', icon: FileText, name: 'Generate Report', desc: 'Pre-configured templates', color: 'var(--pm-purple)' },
    { id: 'emergencyLiquidity', icon: AlertCircle, name: 'Emergency Liquidity', desc: 'Trigger nostro funding', color: 'var(--pm-danger)' },
  ];

  return (
    <div>
      <div className="pm-card-title" style={{marginBottom: 16}}>
        <Zap />
        Quick Action Bar
      </div>
      <div className="pm-quick-grid">
        {actions.map(a => (
          <button
            key={a.id}
            className={`pm-quick-btn ${a.variant === 'primary' ? 'primary' : ''}`}
            onClick={() => onOpenModal(a.id)}
          >
            <div className="icon" style={{background: a.variant === 'primary' ? 'rgba(255,255,255,0.2)' : a.color}}>
              <a.icon />
            </div>
            <div className="name">{a.name}</div>
            <div className="desc">{a.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

// ---------- Payment Rail Status Grid ----------
const RailStatusGrid: React.FC<DashboardProps> = ({ onOpenModal }) => {
  const [regionFilter, setRegionFilter] = useState<string>('ALL');
  const regions = ['ALL', 'KE', 'EA', 'PAN', 'GLOBAL'];
  const filtered = regionFilter === 'ALL' ? rails : rails.filter(r => r.region === regionFilter);

  return (
    <div className="pm-card">
      <div className="pm-card-header">
        <div>
          <div className="pm-card-title"><Globe /> African Payment Rail Status Grid</div>
          <div className="pm-card-subtitle">{filtered.length} rails · {rails.filter(r => r.status === 'online').length} online</div>
        </div>
        <div className="pm-tabs" style={{marginBottom: 0, padding: '3px', gap: 2}}>
          {regions.map(r => (
            <button key={r} className={`pm-tab ${regionFilter === r ? 'active' : ''}`} onClick={() => setRegionFilter(r)} style={{padding: '6px 12px', fontSize: 11}}>
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="pm-rails-grid">
        {filtered.map(r => (
          <div key={r.id} className="pm-rail-card" onClick={() => onOpenModal('railConfig', r)}>
            <div className="pm-rail-head">
              <div className="pm-rail-logo">
                <div className="icon" style={{background: railColor(r.id)}}>
                  {r.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="name">{r.name}</div>
                  <div className="operator">{r.operator}</div>
                </div>
              </div>
              <div className={`pm-rail-health ${r.status}`}>
                <span className="dot" />
                {r.status}
              </div>
            </div>
            <div className="pm-rail-stats">
              <div className="pm-rail-stat">
                <div className="l">Latency</div>
                <div className="v">{r.responseTime}ms</div>
              </div>
              <div className="pm-rail-stat">
                <div className="l">Success</div>
                <div className="v">{r.successRate}%</div>
              </div>
              <div className="pm-rail-stat">
                <div className="l">Volume</div>
                <div className="v">{r.volumeToday}</div>
              </div>
              <div className="pm-rail-stat">
                <div className="l">Settlement</div>
                <div className="v">{r.settlement}</div>
              </div>
            </div>
            <div className="pm-rail-bar">
              <div className="fill" style={{width: `${r.uptime}%`, background: railBarColor(r.id)}} />
            </div>
            <div className="pm-rail-meta">
              <span>Uptime {r.uptime}%</span>
              <span>{r.connectedEntities.toLocaleString()} entities</span>
            </div>
            {r.nextMaintenance && (
              <div style={{marginTop: 8, fontSize: 10, color: 'var(--pm-warning)', fontWeight: 600, display: 'flex', gap: 4}}>
                <AlertTriangle size={10} /> Maintenance: {r.nextMaintenance}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

function railColor(id: string) {
  const map: Record<string, string> = {
    mpesa: '#10B981', pesalink: '#3B82F6', rtgs: '#8B5CF6', eft: '#F59E0B',
    interop: '#06B6D4', eaps: '#EC4899', papss: '#F97316', swift: '#1E293B',
    sepa: '#2563EB', fps: '#DC2626', ach_us: '#16A34A', paypal: '#0070BA',
  };
  return map[id] || '#6B7280';
}

function railBarColor(id: string) {
  const map: Record<string, string> = {
    mpesa: 'var(--pm-gradient-mint)', pesalink: 'var(--pm-gradient-blue)',
    rtgs: 'var(--pm-gradient-violet)', eft: 'var(--pm-gradient-warm)',
    papss: 'var(--pm-gradient-sunset)', swift: 'var(--pm-gradient-slate)',
  };
  return map[id] || 'var(--pm-accent)';
}

// ---------- Liquidity Panel ----------
const LiquidityPanel: React.FC<DashboardProps> = ({ onOpenModal }) => {
  const low = liquidityItems.filter(i => i.balance < i.threshold);
  const totalKES = liquidityItems
    .filter(i => i.currency === 'KES')
    .reduce((sum, i) => sum + i.balance, 0);

  return (
    <div className="pm-card">
      <div className="pm-card-header">
        <div>
          <div className="pm-card-title"><DollarSign /> Multi-Currency Liquidity Position</div>
          <div className="pm-card-subtitle">Real-time balances across nostro & float accounts</div>
        </div>
        <div style={{display: 'flex', gap: 8}}>
          <button className="pm-btn secondary" onClick={() => onOpenModal('replenishRules')} style={{padding: '6px 12px', fontSize: 12}}>
            <Settings /> Auto-replenish
          </button>
          <button className="pm-btn primary" onClick={() => onOpenModal('fxPosition')} style={{padding: '6px 12px', fontSize: 12}}>
            FX Exposure
          </button>
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 16}}>
        <div style={{padding: 14, background: 'var(--pm-accent-soft)', borderRadius: 12, border: '1px solid #BBF7D0'}}>
          <div style={{fontSize: 11, color: 'var(--pm-accent)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.04}}>KES Float Total</div>
          <div style={{fontFamily: 'var(--pm-font-display)', fontSize: 22, fontWeight: 700, marginTop: 4}}>KES {formatCompact(totalKES)}</div>
          <div style={{fontSize: 11, color: 'var(--pm-ink-soft)', marginTop: 4}}>Across 4 accounts</div>
        </div>
        <div style={{padding: 14, background: 'var(--pm-info-soft)', borderRadius: 12, border: '1px solid #BFDBFE'}}>
          <div style={{fontSize: 11, color: 'var(--pm-info)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.04}}>USD Nostro</div>
          <div style={{fontFamily: 'var(--pm-font-display)', fontSize: 22, fontWeight: 700, marginTop: 4}}>$1,420,000</div>
          <div style={{fontSize: 11, color: 'var(--pm-accent)', marginTop: 4}}>↑ 4.2% from yesterday</div>
        </div>
        <div style={{padding: 14, background: low.length > 0 ? 'var(--pm-danger-soft)' : 'var(--pm-accent-soft)', borderRadius: 12, border: low.length > 0 ? '1px solid #FCA5A5' : '1px solid #BBF7D0'}}>
          <div style={{fontSize: 11, color: low.length > 0 ? 'var(--pm-danger)' : 'var(--pm-accent)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.04}}>Alerts</div>
          <div style={{fontFamily: 'var(--pm-font-display)', fontSize: 22, fontWeight: 700, marginTop: 4}}>{low.length} accounts</div>
          <div style={{fontSize: 11, color: 'var(--pm-ink-soft)', marginTop: 4}}>below threshold</div>
        </div>
      </div>

      <div className="pm-liq-list">
        {liquidityItems.slice(0, 8).map(item => {
          const isLow = item.balance < item.threshold;
          const pct = Math.min(100, (item.balance / item.threshold) * 100);
          return (
            <div key={item.id} className="pm-liq-item" onClick={() => onOpenModal('liqDetail', item)}>
              <div className="pm-liq-left">
                <div className="flag" style={{background: item.color}}>{item.currency}</div>
                <div>
                  <div className="name">{item.institution}</div>
                  <div className="desc">{item.type} · Threshold: {item.currency} {formatCompact(item.threshold)}</div>
                </div>
              </div>
              <div className="pm-liq-right">
                <div className="amt">{item.currency} {formatCompact(item.balance)}</div>
                <div className="progress" style={{height: 4, background: 'var(--pm-bg)', borderRadius: 2, marginTop: 4, width: 80}}>
                  <div style={{height: '100%', width: `${Math.min(100, pct)}%`, background: isLow ? 'var(--pm-danger)' : pct > 80 ? 'var(--pm-accent)' : 'var(--pm-warning)', borderRadius: 2}} />
                </div>
                <div className={`trend ${isLow ? 'low' : item.trend === 'up' ? 'ok' : 'warn'}`}>
                  {item.trend === 'up' ? '↑' : item.trend === 'down' ? '↓' : '→'} {item.trend}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {low.length > 0 && (
        <div className="pm-liq-alert" onClick={() => onOpenModal('fundNostro')} style={{cursor: 'pointer'}}>
          <AlertTriangle />
          <div style={{flex: 1}}>
            <strong>{low.length} account{low.length > 1 ? 's' : ''} below threshold</strong>
            <div style={{fontSize: 11, color: '#92400E', marginTop: 2}}>
              {low.map(i => `${i.currency} ${i.institution}`).join(' · ')}
            </div>
          </div>
          <button className="pm-btn danger" style={{padding: '6px 14px', fontSize: 12}}>Fund now</button>
        </div>
      )}
    </div>
  );
};

function formatCompact(n: number): string {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toFixed(0);
}

// ---------- Pending Queue ----------
const PendingQueue: React.FC<DashboardProps> = ({ onOpenModal }) => {
  const [queueFilter, setQueueFilter] = useState<string>('all');
  const handlers: Record<string, string> = {
    approval: 'approvalWorkflow',
    compliance: 'complianceReview',
    kra: 'kraRelease',
    exception: 'exceptionDetail',
    sla: 'slaDetail',
    bulk: 'bulkErrors',
    recon: 'reconMatch',
  };
  const filtered = queueFilter === 'all' ? pendingQueue : pendingQueue.filter(q => q.type === queueFilter);

  return (
    <div className="pm-card">
      <div className="pm-card-header">
        <div>
          <div className="pm-card-title"><AlertCircle /> Pending Actions Queue</div>
          <div className="pm-card-subtitle">{pendingQueue.length} items · {pendingQueue.filter(q => q.priority === 'high').length} high priority</div>
        </div>
        <button className="pm-btn secondary" onClick={() => onOpenModal('queueSettings')} style={{padding: '6px 12px', fontSize: 12}}>
          Configure
        </button>
      </div>
      <div className="pm-tabs">
        {['all', 'approval', 'compliance', 'kra', 'exception', 'sla', 'bulk', 'recon'].map(t => (
          <button key={t} className={`pm-tab ${queueFilter === t ? 'active' : ''}`} onClick={() => setQueueFilter(t)}>
            {t === 'all' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}
            {t !== 'all' && ` (${pendingQueue.filter(q => q.type === t).length})`}
          </button>
        ))}
      </div>
      <div className="pm-queue-list">
        {filtered.map(item => {
          const Icon = {
            compliance: AlertTriangle, kra: ShieldCheck, approval: CheckCircle,
            exception: XCircle, sla: Clock, bulk: FileUp, recon: Activity,
          }[item.type];
          return (
            <div key={item.id} className="pm-queue-item" onClick={() => onOpenModal(handlers[item.type] || 'genericModal', item)}>
              <div className={`pm-queue-icon ${item.type}`}><Icon /></div>
              <div className="pm-queue-body">
                <div className="title">{item.title}</div>
                <div className="desc">{item.desc}</div>
              </div>
              <div className="pm-queue-right">
                {item.amount && <div className="amt">{item.currency} {item.amount.toLocaleString()}</div>}
                <div className="age">{item.age} ago</div>
                <span className={`priority ${item.priority}`}>{item.priority}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------- Your Banks ----------
const YourBanks: React.FC<DashboardProps> = ({ onOpenModal }) => (
  <div className="pm-card">
    <div className="pm-card-header">
      <div>
        <div className="pm-card-title"><Building2 /> Your Banks</div>
        <div className="pm-card-subtitle">{banks.filter(b => b.status === 'connected').length} connected</div>
      </div>
      <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
        <button className="pm-btn primary" onClick={() => onOpenModal('addBank')} style={{padding: '6px 14px', fontSize: 12}}>
          <Plus /> Connect bank
        </button>
        <button className="pm-btn secondary" onClick={() => onOpenModal('manageBanks')} style={{padding: '6px 14px', fontSize: 12}}>
          Manage banks <ChevronRight size={14} />
        </button>
      </div>
    </div>
    <div className="pm-bank-grid">
      {banks.map(b => (
        <div key={b.id} className={`pm-bank-card ${b.variant}`} onClick={() => onOpenModal('bankDetail', b)}>
          <div className="chip">🏦</div>
          <div className="label">NOSTRO · {b.currency}</div>
          <div className="name">{b.name}</div>
          <div className="bal">
            {b.currency} {formatCompact(b.balance)}
            <small>{b.country}</small>
          </div>
          <div style={{marginTop: 12, fontSize: 10, opacity: 0.75, display: 'flex', alignItems: 'center', gap: 4}}>
            <span style={{width: 6, height: 6, borderRadius: '50%', background: b.status === 'connected' ? '#10B981' : '#F59E0B'}} />
            {b.status}
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ---------- Charts ----------
const ChartsSection: React.FC<DashboardProps> = ({ onOpenModal }) => {
  const [range, setRange] = useState('1D');
  return (
  <div className="pm-chart-grid">
    <div className="pm-chart-wrap">
      <div className="pm-card-header" style={{marginBottom: 16}}>
        <div>
          <div className="pm-card-title">Transaction Volume — Today</div>
          <div className="pm-card-subtitle">By currency · KES dominant</div>
        </div>
        <div style={{display: 'flex', gap: 8}}>
          {['1H', '6H', '1D', '7D', '30D'].map(p => (
            <button key={p} className={`pm-filter-chip ${range === p ? 'active' : ''}`} style={{padding: '4px 10px', fontSize: 11}} onClick={() => setRange(p)}>
              {p}
            </button>
          ))}
          <button className="pm-btn-link" onClick={() => onOpenModal('volumeDetail')}>Details →</button>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={volumeChartData}>
          <defs>
            <linearGradient id="gk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gu" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E2DC" />
          <XAxis dataKey="hour" stroke="#9CA3AF" fontSize={11} />
          <YAxis stroke="#9CA3AF" fontSize={11} />
          <Tooltip contentStyle={{borderRadius: 10, border: '1px solid #E5E2DC', fontSize: 12}} />
          <Area type="monotone" dataKey="k" stroke="#10B981" fill="url(#gk)" name="KES (M)" strokeWidth={2} />
          <Area type="monotone" dataKey="usd" stroke="#3B82F6" fill="url(#gu)" name="USD (M)" strokeWidth={2} />
          <Area type="monotone" dataKey="u" stroke="#F59E0B" fillOpacity={0.1} name="UGX (M)" strokeWidth={1.5} />
        </AreaChart>
      </ResponsiveContainer>
    </div>

    <div className="pm-chart-wrap">
      <div className="pm-card-header" style={{marginBottom: 16}}>
        <div>
          <div className="pm-card-title">Rail Success Rates</div>
          <div className="pm-card-subtitle">vs target thresholds</div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={railSuccessData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E2DC" horizontal={false} />
          <XAxis type="number" domain={[95, 100]} stroke="#9CA3AF" fontSize={11} />
          <YAxis type="category" dataKey="name" stroke="#9CA3AF" fontSize={11} width={70} />
          <Tooltip contentStyle={{borderRadius: 10, border: '1px solid #E5E2DC', fontSize: 12}} />
          <Bar dataKey="value" radius={[0, 6, 6, 0]} name="Success %">
            {railSuccessData.map((e, i) => (
              <Cell key={i} fill={e.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
  );
};

// ---------- Transactions Table ----------
const TransactionsTable: React.FC<DashboardProps> = ({ onOpenModal }) => {
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const filtered = recentTransactions.filter(t => {
    if (filter !== 'all' && t.status !== filter) return false;
    if (search && !t.reference.toLowerCase().includes(search.toLowerCase()) && !t.receiver.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="pm-table-wrap">
      <div className="pm-card-header" style={{padding: '18px 22px', borderBottom: '1px solid var(--pm-border)', background: 'var(--pm-surface-2)'}}>
        <div>
          <div className="pm-card-title">Recent Transactions</div>
          <div className="pm-card-subtitle">{filtered.length} transactions · last 24 hours</div>
        </div>
        <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
          <div style={{position: 'relative'}}>
            <Search size={14} style={{position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--pm-muted)'}} />
            <input
              className="pm-form-input"
              style={{paddingLeft: 32, height: 36, fontSize: 13, width: 200}}
              placeholder="Search reference or name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="pm-tabs" style={{marginBottom: 0, padding: '3px', gap: 2}}>
            {['all', 'completed', 'processing', 'failed', 'scheduled', 'reversed'].map(s => (
              <button key={s} className={`pm-tab ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)} style={{padding: '5px 10px', fontSize: 11}}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
          <button className="pm-btn secondary" onClick={() => onOpenModal('exportTicker')} style={{padding: '6px 12px', fontSize: 12}}>
            <Download size={12} /> Export
          </button>
        </div>
      </div>
      <div style={{overflowX: 'auto'}}>
        <table className="pm-table">
          <thead>
            <tr>
              <th>Reference</th>
              <th>From</th>
              <th>To</th>
              <th>Rail</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Fee</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(t => (
              <tr key={t.id} onClick={() => onOpenModal('transactionDetail', t)} style={{cursor: 'pointer'}}>
                <td><span className="ref">{t.reference}</span></td>
                <td>
                  <div className="party">
                    <div className="av" style={{background: railColor(t.rail.toLowerCase().split(' ')[0])}}>{t.sender.substring(0, 2).toUpperCase()}</div>
                    <div>
                      <div className="name">{t.sender}</div>
                      <div className="sub">{t.senderSub}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="party">
                    <div className="av" style={{background: '#64748B'}}>{t.receiver.substring(0, 2).toUpperCase()}</div>
                    <div>
                      <div className="name">{t.receiver}</div>
                      <div className="sub">{t.receiverSub}</div>
                    </div>
                  </div>
                </td>
                <td><span className="pm-chip primary">{t.rail}</span></td>
                <td>
                  <span className={`amt ${t.direction}`}>
                    {t.direction === 'out' ? '-' : '+'} {t.currency} {t.amount.toLocaleString()}
                  </span>
                </td>
                <td>
                  <span className={`pm-status-pill ${t.status}`}>
                    <span className="d" /> {t.status}
                  </span>
                </td>
                <td style={{fontSize: 12, color: 'var(--pm-ink-soft)'}}>{t.date}</td>
                <td style={{fontSize: 12, fontWeight: 600}}>{t.currency} {t.fee.toLocaleString()}</td>
                <td>
                  <div className="row-actions" onClick={(e) => e.stopPropagation()}>
                    <button className="row-action" onClick={() => onOpenModal('transactionDetail', t)} title="View">
                      <Eye />
                    </button>
                    <button className="row-action" title="More">
                      <MoreHorizontal />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{padding: '14px 22px', borderTop: '1px solid var(--pm-border)', background: 'var(--pm-surface-2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: 'var(--pm-muted)'}}>
        <div>Showing {filtered.length} of {recentTransactions.length}</div>
        <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
          <button className="pm-btn ghost" style={{padding: '4px 10px', fontSize: 12}}><ChevronLeft size={14} /> Prev</button>
          <button className="pm-btn secondary" style={{padding: '4px 10px', fontSize: 12}}>1</button>
          <button className="pm-btn ghost" style={{padding: '4px 10px', fontSize: 12}}>2</button>
          <button className="pm-btn ghost" style={{padding: '4px 10px', fontSize: 12}}>3</button>
          <button className="pm-btn ghost" style={{padding: '4px 10px', fontSize: 12}}>Next <ChevronRight size={14} /></button>
        </div>
      </div>
    </div>
  );
};

// ---------- Bottom Stats Row ----------
const BottomStats: React.FC<DashboardProps> = ({ onOpenModal }) => {
  const stats = [
    { icon: ArrowUpRight, label: 'This month', value: `$${revenueMetrics.month.total.toLocaleString()}`, sub: 'sent & received', color: 'var(--pm-accent)', onClick: 'monthlyReport' },
    { icon: DollarSign, label: 'Saved on fees', value: `$342`, sub: 'vs. traditional banks', color: 'var(--pm-primary)', onClick: 'feeComparison' },
    { icon: Clock, label: 'Time saved', value: `4.2 hrs`, sub: 'this month', color: 'var(--pm-warning)', onClick: 'timeSaved' },
    { icon: ShieldCheck, label: 'API Status', value: `${systemStatus.uptime}%`, sub: `${systemStatus.avgLatency}ms avg latency`, color: 'var(--pm-accent)', onClick: 'apiStatus' },
  ];

  return (
    <div className="pm-stats-row">
      {stats.map((s, i) => (
        <div key={i} className="pm-stat-card" onClick={() => onOpenModal(s.onClick)} style={{cursor: 'pointer'}}>
          <div className="icon" style={{background: s.color}}>
            <s.icon />
          </div>
          <div>
            <div className="label">{s.label}</div>
            <div className="value">{s.value}</div>
            <div className="sub">{s.sub}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

// ---------- FX Rates Mini Widget ----------
const FXWidget: React.FC<DashboardProps> = ({ onOpenModal }) => (
  <div className="pm-card">
    <div className="pm-card-header">
      <div>
        <div className="pm-card-title"><Globe /> Live FX Rates</div>
        <div className="pm-card-subtitle">Mid-market · updated 3s ago</div>
      </div>
      <button className="pm-btn-link" onClick={() => onOpenModal('fxExchange')}>Trade FX →</button>
    </div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10}}>
      {fxRates.slice(0, 8).map(fx => (
        <div key={fx.pair} style={{padding: 10, background: 'var(--pm-surface-2)', borderRadius: 10, border: '1px solid var(--pm-border)'}}>
          <div style={{fontSize: 10, color: 'var(--pm-muted)', fontWeight: 600, textTransform: 'uppercase'}}>{fx.pair}</div>
          <div style={{fontFamily: 'var(--pm-font-display)', fontSize: 15, fontWeight: 700, marginTop: 4}}>{fx.rate}</div>
          <div style={{fontSize: 10, color: fx.change > 0 ? 'var(--pm-accent)' : 'var(--pm-danger)', fontWeight: 600, marginTop: 2}}>
            {fx.change > 0 ? '↑' : '↓'} {Math.abs(fx.change)}
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ---------- Revenue Breakdown ----------
const RevenueSection: React.FC<DashboardProps> = ({ onOpenModal }) => (
  <div className="pm-card">
    <div className="pm-card-header">
      <div>
        <div className="pm-card-title"><DollarSign /> Revenue Breakdown</div>
        <div className="pm-card-subtitle">Today · KES {revenueMetrics.today.total.toLocaleString()}</div>
      </div>
      <button className="pm-btn secondary" onClick={() => onOpenModal('revenueReport')} style={{padding: '6px 12px', fontSize: 12}}>
        Full report
      </button>
    </div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16}}>
      {[
        { label: 'Transaction Fees', value: revenueMetrics.today.fees, color: 'var(--pm-primary)', pct: 58 },
        { label: 'FX Spreads', value: revenueMetrics.today.fx, color: 'var(--pm-accent)', pct: 25 },
        { label: 'Rail Commissions', value: revenueMetrics.today.commission, color: 'var(--pm-purple)', pct: 17 },
      ].map((r, i) => (
        <div key={i} style={{padding: 18, background: 'var(--pm-surface-2)', borderRadius: 14, border: '1px solid var(--pm-border)'}}>
          <div style={{width: 40, height: 40, borderRadius: 10, background: r.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', marginBottom: 12}}>
            <DollarSign size={20} />
          </div>
          <div style={{fontSize: 11, color: 'var(--pm-muted)', textTransform: 'uppercase', letterSpacing: 0.04, fontWeight: 600}}>{r.label}</div>
          <div style={{fontFamily: 'var(--pm-font-display)', fontSize: 24, fontWeight: 700, marginTop: 4}}>KES {r.value.toLocaleString()}</div>
          <div style={{marginTop: 10}}>
            <div className="pm-progress"><div className="bar" style={{width: `${r.pct}%`, background: r.color}} /></div>
            <div style={{fontSize: 11, color: 'var(--pm-muted)', marginTop: 4}}>{r.pct}% of total</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ---------- New to BaaS (info card) ----------
const NewToBaaS: React.FC<DashboardProps> = ({ onOpenModal }) => (
  <div className="pm-card" style={{background: 'linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 100%)', border: '1px solid #C4B5FD'}}>
    <div className="pm-card-title" style={{marginBottom: 12}}>
      <Info style={{color: 'var(--pm-purple)'}} />
      New to BaaS?
    </div>
    <div style={{fontSize: 13, color: 'var(--pm-ink-soft)', lineHeight: 1.6, marginBottom: 16}}>
      Banking-as-a-Service means you get bank infrastructure without being a bank.
      Send, receive, and manage money across <strong>127 banks</strong> with one account.
    </div>
    <button className="pm-btn primary" onClick={() => onOpenModal('baasGuide')} style={{background: 'var(--pm-purple)'}}>
      Learn how it works <ChevronRight size={14} />
    </button>
  </div>
);

// ---------- Reports Widget ----------
const ReportsWidget: React.FC<DashboardProps> = ({ onOpenModal }) => (
  <div className="pm-card">
    <div className="pm-card-header">
      <div>
        <div className="pm-card-title"><FileText /> Scheduled Reports</div>
        <div className="pm-card-subtitle">{reportTemplates.length} active templates</div>
      </div>
      <button className="pm-btn primary" onClick={() => onOpenModal('generateReport')} style={{padding: '6px 14px', fontSize: 12}}>
        <Plus size={14} /> New report
      </button>
    </div>
    <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
      {reportTemplates.slice(0, 4).map(r => (
        <div key={r.id} style={{padding: 12, background: 'var(--pm-surface-2)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer'}} onClick={() => onOpenModal('reportDetail', r)}>
          <div>
            <div style={{fontWeight: 600, fontSize: 13}}>{r.name}</div>
            <div style={{fontSize: 11, color: 'var(--pm-muted)'}}>{r.schedule} · {r.recipients} recipients · {r.format}</div>
          </div>
          <ChevronRight size={16} color="var(--pm-muted)" />
        </div>
      ))}
    </div>
  </div>
);

// ---------- CSAT ----------
const CSATWidget: React.FC<DashboardProps> = ({ onOpenModal }) => (
  <div className="pm-card">
    <div className="pm-card-title" style={{marginBottom: 16}}>
      <ShieldCheck /> Customer Satisfaction (CSAT)
    </div>
    <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
      <div style={{position: 'relative', width: 120, height: 120}}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={[{v: 92}, {v: 8}]} dataKey="v" innerRadius={45} outerRadius={58} startAngle={90} endAngle={-270}>
              <Cell fill="var(--pm-accent)" />
              <Cell fill="var(--pm-bg)" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontFamily: 'var(--pm-font-display)', fontSize: 28, fontWeight: 700}}>92%</div>
          <div style={{fontSize: 10, color: 'var(--pm-muted)'}}>CSAT</div>
        </div>
      </div>
      <div style={{flex: 1}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
          {[
            { label: 'Very satisfied', pct: 68, color: 'var(--pm-accent)' },
            { label: 'Satisfied', pct: 24, color: 'var(--pm-info)' },
            { label: 'Neutral', pct: 6, color: 'var(--pm-warning)' },
            { label: 'Dissatisfied', pct: 2, color: 'var(--pm-danger)' },
          ].map((s, i) => (
            <div key={i}>
              <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4}}>
                <span>{s.label}</span>
                <span style={{fontWeight: 700}}>{s.pct}%</span>
              </div>
              <div className="pm-progress"><div className="bar" style={{width: `${s.pct}%`, background: s.color}} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <button className="pm-btn-link" onClick={() => onOpenModal('csatDetails')} style={{marginTop: 16}}>View full survey breakdown →</button>
  </div>
);

// ---------- Cost per Transaction ----------
const CostPerTxWidget: React.FC<DashboardProps> = ({ onOpenModal }) => (
  <div className="pm-card">
    <div className="pm-card-title" style={{marginBottom: 16}}>
      <DollarSign /> Cost per Transaction per Rail
    </div>
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={[
        { rail: 'M-Pesa', cost: 12 },
        { rail: 'PesaLink', cost: 18 },
        { rail: 'RTGS', cost: 250 },
        { rail: 'EFT', cost: 8 },
        { rail: 'PAPSS', cost: 180 },
        { rail: 'SWIFT', cost: 22 },
        { rail: 'SEPA', cost: 5 },
      ]}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E2DC" />
        <XAxis dataKey="rail" stroke="#9CA3AF" fontSize={10} />
        <YAxis stroke="#9CA3AF" fontSize={11} />
        <Tooltip contentStyle={{borderRadius: 10, fontSize: 12}} />
        <Bar dataKey="cost" fill="var(--pm-gradient-hero)" radius={[6, 6, 0, 0]} name="Cost (KES)" />
      </BarChart>
    </ResponsiveContainer>
    <div style={{fontSize: 11, color: 'var(--pm-muted)', marginTop: 8}}>
      Blended avg: <strong style={{color: 'var(--pm-ink)'}}>KES 73</strong> per tx · margin 42%
    </div>
    <button className="pm-btn-link" onClick={() => onOpenModal('marginAnalysis')} style={{marginTop: 8}}>Margin analysis →</button>
  </div>
);

// Export everything
export const Dashboard = {
  KPICards, LiveTicker, AttentionPanel, QuickActions, RailStatusGrid,
  LiquidityPanel, PendingQueue, YourBanks, ChartsSection, TransactionsTable,
  BottomStats, FXWidget, RevenueSection, NewToBaaS, ReportsWidget, CSATWidget, CostPerTxWidget,
};

// Re-export for use in App
export type { DashboardProps };
