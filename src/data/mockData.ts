// PayMo BaaS — Mock Data (Africa-First)
// All data represents realistic operational state for an admin dashboard.

export const adminUser = {
  name: 'Joseph Mwangi',
  role: 'Chief Operations Officer',
  initials: 'JM',
  email: 'j.mwangi@paymo.io',
};

export const systemStatus = {
  allNormal: true,
  uptime: 99.98,
  avgLatency: 47,
};

// ---------- Live Ticker ----------
export type TickerItem = {
  id: string;
  amount: number;
  currency: string;
  sender: string;
  senderType: 'bank' | 'mpesa' | 'paypal' | 'mtn';
  receiver: string;
  receiverType: 'bank' | 'mpesa' | 'paypal' | 'mtn';
  rail: string;
  status: 'completed' | 'processing' | 'failed' | 'scheduled' | 'reversed';
  timestamp: string;
  reference: string;
  direction: 'incoming' | 'outgoing';
  riskFlag?: boolean;
};

export const tickerItems: TickerItem[] = [
  { id: '1', amount: 125000, currency: 'KES', sender: 'Safaricom 0722****341', senderType: 'mpesa', receiver: 'KCB 0123***4567', receiverType: 'bank', rail: 'M-Pesa B2B', status: 'completed', timestamp: '14:32:07 EAT', reference: 'PM26KE001A', direction: 'incoming' },
  { id: '2', amount: 4500, currency: 'USD', sender: 'Wise Holdings Ltd', senderType: 'bank', receiver: 'PayMo USD Nostro', receiverType: 'bank', rail: 'SWIFT gpi', status: 'processing', timestamp: '14:31:44 EAT', reference: 'PM26US009B', direction: 'incoming' },
  { id: '3', amount: 890000, currency: 'KES', sender: 'PayMo Float', senderType: 'bank', receiver: 'MTN 0772****998', receiverType: 'mpesa', rail: 'PesaLink', status: 'completed', timestamp: '14:30:18 EAT', reference: 'PM26KE002C', direction: 'outgoing' },
  { id: '4', amount: 2500000, currency: 'KES', sender: 'Equity 201400***12', senderType: 'bank', receiver: 'Stanbic 90012***34', receiverType: 'bank', rail: 'RTGS', status: 'processing', timestamp: '14:28:55 EAT', reference: 'PM26KE003D', direction: 'outgoing', riskFlag: true },
  { id: '5', amount: 1200, currency: 'GBP', sender: 'PayPal user@uk.co', senderType: 'paypal', receiver: 'PayMo GBP Nostro', receiverType: 'bank', rail: 'PayPal', status: 'failed', timestamp: '14:27:12 EAT', reference: 'PM26GB004E', direction: 'incoming' },
  { id: '6', amount: 350000, currency: 'UGX', sender: 'Airtel 0701****776', senderType: 'mpesa', receiver: 'Centenary 1122***33', receiverType: 'bank', rail: 'MoMo Interop', status: 'completed', timestamp: '14:25:40 EAT', reference: 'PM26UG005F', direction: 'incoming' },
  { id: '7', amount: 15000, currency: 'EUR', sender: 'SEPA Instant DE89', senderType: 'bank', receiver: 'PayMo EUR Nostro', receiverType: 'bank', rail: 'SEPA Inst', status: 'completed', timestamp: '14:22:19 EAT', reference: 'PM26EU006G', direction: 'incoming' },
  { id: '8', amount: 75000, currency: 'KES', sender: 'Co-op 011234***', senderType: 'bank', receiver: 'M-Pesa 0711****556', receiverType: 'mpesa', rail: 'PesaLink', status: 'scheduled', timestamp: '15:00:00 EAT', reference: 'PM26KE007H', direction: 'outgoing' },
  { id: '9', amount: 450000, currency: 'TZS', sender: 'Vodacom 0755****221', senderType: 'mpesa', receiver: 'CRDB 0123***45', receiverType: 'bank', rail: 'EFT', status: 'reversed', timestamp: '14:10:55 EAT', reference: 'PM26TZ008I', direction: 'outgoing' },
  { id: '10', amount: 22000, currency: 'USD', sender: 'Corresp. Chase NY', senderType: 'bank', receiver: 'PayMo USD Nostro', receiverType: 'bank', rail: 'SWIFT', status: 'processing', timestamp: '14:05:30 EAT', reference: 'PM26US009J', direction: 'incoming' },
  { id: '11', amount: 1800000, currency: 'RWF', sender: 'MTN MoMo 0788****01', senderType: 'mpesa', receiver: 'BK Rwanda 111***', receiverType: 'bank', rail: 'PAPSS', status: 'completed', timestamp: '13:58:14 EAT', reference: 'PM26RW010K', direction: 'incoming' },
  { id: '12', amount: 95000, currency: 'KES', sender: 'PayMo Float', senderType: 'bank', receiver: 'Airtel 0733****221', receiverType: 'mpesa', rail: 'M-Pesa B2C', status: 'completed', timestamp: '13:50:02 EAT', reference: 'PM26KE011L', direction: 'outgoing' },
];

// ---------- KPI Metrics ----------
export const kpiMetrics = {
  totalBalance: { amount: 12847.92, currency: 'USD', change: 2.4 },
  volume: { amount: 47.2, unit: 'K', change: 12.3, direction: 'up' as const },
  success: { amount: 99.2, unit: '%', change: 0.3, direction: 'up' as const, target: 99.0 },
  settlement: { amount: 4.2, unit: 's', realtime: true },
  banks: { amount: 127, change: 3, direction: 'up' as const },
  sub: {
    available: { value: 9240, currency: 'USD' },
    processing: { value: 3200, currency: 'USD' },
    saved: { value: 407, currency: 'USD' },
  },
};

// ---------- Rails ----------
export type RailStatus = {
  id: string;
  name: string;
  operator: string;
  region: 'KE' | 'EA' | 'PAN' | 'GLOBAL';
  status: 'online' | 'degraded' | 'offline';
  responseTime: number; // ms
  successRate: number; // %
  volumeToday: string;
  settlement: string;
  uptime: number; // %
  nextMaintenance?: string;
  connectedEntities: number;
};

export const rails: RailStatus[] = [
  { id: 'mpesa', name: 'M-Pesa', operator: 'Safaricom', region: 'KE', status: 'online', responseTime: 187, successRate: 99.6, volumeToday: 'KES 412M', settlement: 'T+0', uptime: 99.98, connectedEntities: 24_000_000 },
  { id: 'pesalink', name: 'PesaLink', operator: 'IPSL / KBA', region: 'KE', status: 'online', responseTime: 92, successRate: 99.4, volumeToday: 'KES 184M', settlement: 'Instant', uptime: 99.95, connectedEntities: 34 },
  { id: 'rtgs', name: 'RTGS', operator: 'CBK / KEPSS', region: 'KE', status: 'online', responseTime: 420, successRate: 99.9, volumeToday: 'KES 1.8B', settlement: 'Real-time', uptime: 99.99, nextMaintenance: 'Sun 02:00 EAT', connectedEntities: 42 },
  { id: 'eft', name: 'EFT / ACH', operator: 'KBA', region: 'KE', status: 'online', responseTime: 1200, successRate: 98.8, volumeToday: 'KES 68M', settlement: 'T+1', uptime: 99.7, connectedEntities: 40 },
  { id: 'interop', name: 'MoMo Interop', operator: 'Telcos', region: 'EA', status: 'degraded', responseTime: 3200, successRate: 97.2, volumeToday: 'UGX 92M', settlement: 'T+0', uptime: 98.4, connectedEntities: 8 },
  { id: 'eaps', name: 'EAPS', operator: 'EAC Central Banks', region: 'EA', status: 'online', responseTime: 1800, successRate: 98.5, volumeToday: 'KES 41M', settlement: 'T+1', uptime: 99.2, connectedEntities: 5 },
  { id: 'papss', name: 'PAPSS', operator: 'Afreximbank', region: 'PAN', status: 'online', responseTime: 980, successRate: 98.9, volumeToday: 'USD 4.2M', settlement: '<120s', uptime: 99.6, connectedEntities: 19 },
  { id: 'swift', name: 'SWIFT gpi', operator: 'SWIFT', region: 'GLOBAL', status: 'online', responseTime: 6200, successRate: 97.8, volumeToday: 'USD 2.1M', settlement: 'T+1..T+5', uptime: 99.9, connectedEntities: 11_000 },
  { id: 'sepa', name: 'SEPA Instant', operator: 'EPC', region: 'GLOBAL', status: 'online', responseTime: 320, successRate: 99.1, volumeToday: 'EUR 480K', settlement: 'Instant', uptime: 99.8, connectedEntities: 34 },
  { id: 'fps', name: 'Faster Payments', operator: 'Pay.UK', region: 'GLOBAL', status: 'online', responseTime: 280, successRate: 99.3, volumeToday: 'GBP 210K', settlement: 'Instant', uptime: 99.9, connectedEntities: 2_800 },
  { id: 'ach_us', name: 'ACH (US)', operator: 'NACHA', region: 'GLOBAL', status: 'online', responseTime: 1500, successRate: 98.6, volumeToday: 'USD 780K', settlement: 'T+1', uptime: 99.6, connectedEntities: 10_500 },
  { id: 'paypal', name: 'PayPal', operator: 'PayPal Inc', region: 'GLOBAL', status: 'degraded', responseTime: 2400, successRate: 96.4, volumeToday: 'USD 124K', settlement: 'Instant', uptime: 99.1, connectedEntities: 400_000_000 },
];

// ---------- Liquidity ----------
export type LiquidityItem = {
  id: string;
  currency: string;
  institution: string;
  type: 'Float' | 'Nostro' | 'Vostro';
  balance: number;
  threshold: number;
  trend: 'up' | 'down' | 'stable';
  color: string;
};

export const liquidityItems: LiquidityItem[] = [
  { id: '1', currency: 'KES', institution: 'Safaricom M-Pesa', type: 'Float', balance: 48_200_000, threshold: 10_000_000, trend: 'down', color: '#10B981' },
  { id: '2', currency: 'KES', institution: 'KCB Bank', type: 'Nostro', balance: 125_600_000, threshold: 25_000_000, trend: 'up', color: '#3B82F6' },
  { id: '3', currency: 'KES', institution: 'Equity Bank', type: 'Nostro', balance: 89_400_000, threshold: 25_000_000, trend: 'stable', color: '#F59E0B' },
  { id: '4', currency: 'KES', institution: 'Co-operative Bank', type: 'Nostro', balance: 42_300_000, threshold: 25_000_000, trend: 'down', color: '#8B5CF6' },
  { id: '5', currency: 'KES', institution: 'Stanbic Bank', type: 'Nostro', balance: 8_200_000, threshold: 10_000_000, trend: 'down', color: '#EF4444' },
  { id: '6', currency: 'USD', institution: 'Standard Chartered NY', type: 'Nostro', balance: 1_420_000, threshold: 500_000, trend: 'up', color: '#0EA5E9' },
  { id: '7', currency: 'EUR', institution: 'Deutsche Bank', type: 'Nostro', balance: 860_000, threshold: 200_000, trend: 'stable', color: '#10B981' },
  { id: '8', currency: 'GBP', institution: 'Barclays UK', type: 'Nostro', balance: 420_000, threshold: 150_000, trend: 'up', color: '#F97316' },
  { id: '9', currency: 'UGX', institution: 'MTN Uganda', type: 'Float', balance: 3_200_000_000, threshold: 1_000_000_000, trend: 'down', color: '#10B981' },
  { id: '10', currency: 'TZS', institution: 'Vodacom Tanzania', type: 'Float', balance: 1_800_000_000, threshold: 500_000_000, trend: 'stable', color: '#6366F1' },
  { id: '11', currency: 'RWF', institution: 'Bank of Kigali', type: 'Nostro', balance: 420_000_000, threshold: 150_000_000, trend: 'down', color: '#EC4899' },
  { id: '12', currency: 'NGN', institution: 'Access Bank', type: 'Nostro', balance: 18_000_000, threshold: 10_000_000, trend: 'up', color: '#14B8A6' },
];

// ---------- Pending Queue ----------
export type QueueItem = {
  id: string;
  type: 'compliance' | 'kra' | 'approval' | 'exception' | 'sla' | 'bulk' | 'recon';
  title: string;
  desc: string;
  amount?: number;
  currency?: string;
  age: string;
  priority: 'high' | 'med' | 'low';
};

export const pendingQueue: QueueItem[] = [
  { id: 'q1', type: 'approval', title: 'High-value RTGS transfer — KES 2.5M', desc: 'Requires second approver authorization', amount: 2_500_000, currency: 'KES', age: '6 min', priority: 'high' },
  { id: 'q2', type: 'compliance', title: 'AML flag — M-Pesa incoming KES 845K', desc: 'Velocity check triggered on sender 0722****', amount: 845_000, currency: 'KES', age: '14 min', priority: 'high' },
  { id: 'q3', type: 'kra', title: 'KRA eTIMS hold — B2C disbursement', desc: 'Tax invoice verification pending for 12 items', amount: 1_200_000, currency: 'KES', age: '28 min', priority: 'med' },
  { id: 'q4', type: 'exception', title: 'Failed M-Pesa STK Push retry', desc: 'Recipient phone unreachable — 3 attempts made', amount: 25_000, currency: 'KES', age: '1 hr', priority: 'med' },
  { id: 'q5', type: 'sla', title: 'SLA breach warning — SWIFT payout', desc: 'Approaching 24h SLA on USD 4,500 transfer', amount: 4_500, currency: 'USD', age: '22 hr', priority: 'high' },
  { id: 'q6', type: 'bulk', title: 'Bulk upload errors — 7 of 240 failed', desc: 'Invalid IBAN format in rows 14, 29, 88', amount: 840_000, currency: 'KES', age: '3 hr', priority: 'med' },
  { id: 'q7', type: 'recon', title: 'Reconciliation mismatch — Stanbic Nostro', desc: '4 items unmatched with statement ref STB-2026-01-24', amount: 620_000, currency: 'KES', age: '6 hr', priority: 'low' },
  { id: 'q8', type: 'exception', title: 'PesaLink reversal — duplicate debit', desc: 'Customer reported double debit, auto-reversal triggered', amount: 185_000, currency: 'KES', age: '8 hr', priority: 'med' },
];

// ---------- Attention ----------
export type AttentionItem = {
  id: string;
  type: 'warn' | 'info' | 'success' | 'danger';
  title: string;
  desc: string;
  actionLabel: string;
};

export const attentionItems: AttentionItem[] = [
  { id: 'a1', type: 'warn', title: 'Verify identity for SWIFT', desc: 'Upload ID to send over $5,000 internationally. Takes 2 minutes.', actionLabel: 'Verify now' },
  { id: 'a2', type: 'info', title: 'Recurring: Rent payment', desc: '$1,850 → Landlord · Due in 3 days · Auto-pay enabled', actionLabel: 'View details' },
  { id: 'a3', type: 'success', title: 'FX rate alert triggered', desc: 'USD → EUR at 0.9234. Your target rate. Exchange now?', actionLabel: 'Exchange $2,000' },
  { id: 'a4', type: 'danger', title: 'Stanbic Nostro below threshold', desc: 'Balance KES 8.2M is below KES 10M auto-replenishment trigger.', actionLabel: 'Fund now' },
];

// ---------- Banks ----------
export type Bank = {
  id: string;
  name: string;
  country: string;
  balance: number;
  currency: string;
  status: 'connected' | 'pending' | 'error';
  variant: 'v1' | 'v2' | 'v3' | 'v4' | 'v5' | 'v6';
};

export const banks: Bank[] = [
  { id: 'b1', name: 'KCB Bank', country: 'Kenya', balance: 125_600_000, currency: 'KES', status: 'connected', variant: 'v1' },
  { id: 'b2', name: 'Equity Bank', country: 'Kenya', balance: 89_400_000, currency: 'KES', status: 'connected', variant: 'v2' },
  { id: 'b3', name: 'Co-op Bank', country: 'Kenya', balance: 42_300_000, currency: 'KES', status: 'connected', variant: 'v3' },
  { id: 'b4', name: 'Stanbic Kenya', country: 'Kenya', balance: 8_200_000, currency: 'KES', status: 'connected', variant: 'v4' },
  { id: 'b5', name: 'MTN Uganda', country: 'Uganda', balance: 3_200_000_000, currency: 'UGX', status: 'connected', variant: 'v5' },
  { id: 'b6', name: 'StanChart NY', country: 'USA', balance: 1_420_000, currency: 'USD', status: 'connected', variant: 'v6' },
];

// ---------- Transactions Table ----------
export type Transaction = {
  id: string;
  reference: string;
  sender: string;
  senderSub: string;
  receiver: string;
  receiverSub: string;
  amount: number;
  currency: string;
  rail: string;
  status: 'completed' | 'processing' | 'failed' | 'scheduled' | 'reversed' | 'pending';
  date: string;
  direction: 'in' | 'out';
  fee: number;
};

export const recentTransactions: Transaction[] = [
  { id: 't1', reference: 'PM26KE001A', sender: 'Safaricom 0722****341', senderSub: 'M-Pesa B2C', receiver: 'KCB 0123***4567', receiverSub: 'Jane Muthoni', amount: 125_000, currency: 'KES', rail: 'M-Pesa', status: 'completed', date: 'Today 14:32', direction: 'in', fee: 125 },
  { id: 't2', reference: 'PM26KE002C', sender: 'PayMo Float', senderSub: 'Treasury', receiver: 'MTN 0772****998', receiverSub: 'Peter Ochieng', amount: 890_000, currency: 'KES', rail: 'PesaLink', status: 'completed', date: 'Today 14:30', direction: 'out', fee: 89 },
  { id: 't3', reference: 'PM26KE003D', sender: 'Equity 201400***12', senderSub: 'Equity Corp', receiver: 'Stanbic 90012***34', receiverSub: 'Acme Ltd', amount: 2_500_000, currency: 'KES', rail: 'RTGS', status: 'processing', date: 'Today 14:28', direction: 'out', fee: 250 },
  { id: 't4', reference: 'PM26GB004E', sender: 'PayPal user@uk.co', senderSub: 'PayPal', receiver: 'PayMo GBP', receiverSub: 'Nostro', amount: 1_200, currency: 'GBP', rail: 'PayPal', status: 'failed', date: 'Today 14:27', direction: 'in', fee: 0 },
  { id: 't5', reference: 'PM26US009B', sender: 'Wise Holdings', senderSub: 'SWIFT', receiver: 'PayMo USD', receiverSub: 'Nostro', amount: 4_500, currency: 'USD', rail: 'SWIFT gpi', status: 'processing', date: 'Today 14:31', direction: 'in', fee: 22 },
  { id: 't6', reference: 'PM26UG005F', sender: 'Airtel 0701****776', senderSub: 'MTN MoMo', receiver: 'Centenary 1122***33', receiverSub: 'John Kato', amount: 350_000, currency: 'UGX', rail: 'MoMo Interop', status: 'completed', date: 'Today 14:25', direction: 'in', fee: 35 },
  { id: 't7', reference: 'PM26EU006G', sender: 'SEPA DE893704004', senderSub: 'SEPA Instant', receiver: 'PayMo EUR', receiverSub: 'Nostro', amount: 15_000, currency: 'EUR', rail: 'SEPA Inst', status: 'completed', date: 'Today 14:22', direction: 'in', fee: 5 },
  { id: 't8', reference: 'PM26KE007H', sender: 'Co-op 011234***', senderSub: 'Co-op Bank', receiver: 'M-Pesa 0711****556', receiverSub: 'Mary Wanjiku', amount: 75_000, currency: 'KES', rail: 'PesaLink', status: 'scheduled', date: 'Today 15:00', direction: 'out', fee: 15 },
  { id: 't9', reference: 'PM26TZ008I', sender: 'Vodacom 0755****221', senderSub: 'Vodacom TZ', receiver: 'CRDB 0123***45', receiverSub: 'Asha Juma', amount: 450_000, currency: 'TZS', rail: 'EFT', status: 'reversed', date: 'Today 14:10', direction: 'out', fee: 0 },
  { id: 't10', reference: 'PM26RW010K', sender: 'MTN MoMo 0788****01', senderSub: 'MTN Rwanda', receiver: 'BK Rwanda 111***', receiverSub: 'Eric Habimana', amount: 1_800_000, currency: 'RWF', rail: 'PAPSS', status: 'completed', date: 'Today 13:58', direction: 'in', fee: 18 },
];

// ---------- Chart Data ----------
export const volumeChartData = [
  { hour: '08:00', k: 2.4, u: 0.8, t: 0.4, r: 0.2, usd: 0.9 },
  { hour: '09:00', k: 3.8, u: 1.2, t: 0.6, r: 0.3, usd: 1.4 },
  { hour: '10:00', k: 5.2, u: 1.8, t: 0.9, r: 0.5, usd: 1.9 },
  { hour: '11:00', k: 6.8, u: 2.2, t: 1.1, r: 0.6, usd: 2.3 },
  { hour: '12:00', k: 7.4, u: 2.4, t: 1.2, r: 0.7, usd: 2.5 },
  { hour: '13:00', k: 6.2, u: 2.0, t: 1.0, r: 0.5, usd: 2.1 },
  { hour: '14:00', k: 7.8, u: 2.6, t: 1.3, r: 0.8, usd: 2.8 },
  { hour: '15:00', k: 8.2, u: 2.8, t: 1.4, r: 0.9, usd: 3.1 },
  { hour: '16:00', k: 7.6, u: 2.4, t: 1.2, r: 0.7, usd: 2.6 },
  { hour: '17:00', k: 6.8, u: 2.0, t: 1.0, r: 0.6, usd: 2.2 },
];

export const railSuccessData = [
  { name: 'M-Pesa', value: 99.6, color: '#10B981' },
  { name: 'PesaLink', value: 99.4, color: '#3B82F6' },
  { name: 'RTGS', value: 99.9, color: '#8B5CF6' },
  { name: 'EFT', value: 98.8, color: '#F59E0B' },
  { name: 'PAPSS', value: 98.9, color: '#EC4899' },
  { name: 'SWIFT', value: 97.8, color: '#EF4444' },
  { name: 'MoMo', value: 97.2, color: '#06B6D4' },
];

// ---------- Revenue ----------
export const revenueMetrics = {
  today: { fees: 42_800, fx: 18_200, commission: 12_400, total: 73_400, currency: 'KES' },
  month: { fees: 1_280_000, fx: 640_000, commission: 380_000, total: 2_300_000, currency: 'KES' },
};

// ---------- FX Rates ----------
export const fxRates = [
  { pair: 'USD/KES', rate: 129.45, change: -0.32 },
  { pair: 'EUR/KES', rate: 140.82, change: 0.18 },
  { pair: 'GBP/KES', rate: 163.21, change: -0.14 },
  { pair: 'UGX/KES', rate: 0.034, change: 0.02 },
  { pair: 'TZS/KES', rate: 0.050, change: -0.01 },
  { pair: 'RWF/KES', rate: 0.096, change: 0.004 },
  { pair: 'USD/UGX', rate: 3810, change: 12 },
  { pair: 'USD/TZS', rate: 2580, change: -8 },
];

// ---------- Compliance / Reports ----------
export const reportTemplates = [
  { id: 'r1', name: 'Daily Transaction Summary', schedule: 'Daily 06:00 EAT', recipients: 4, format: 'PDF + XLSX' },
  { id: 'r2', name: 'Weekly Compliance Report', schedule: 'Monday 08:00', recipients: 2, format: 'PDF' },
  { id: 'r3', name: 'KRA eTIMS Reconciliation', schedule: 'Daily 23:00', recipients: 1, format: 'CSV' },
  { id: 'r4', name: 'Monthly Revenue Breakdown', schedule: '1st of month', recipients: 6, format: 'PDF' },
  { id: 'r5', name: 'Liquidity Position', schedule: 'Hourly', recipients: 3, format: 'JSON' },
  { id: 'r6', name: 'Rail Performance Dashboard', schedule: 'Real-time', recipients: 12, format: 'Dashboard' },
];
