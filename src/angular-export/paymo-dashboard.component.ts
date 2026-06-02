import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-paymo-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './paymo-dashboard.component.html',
  styleUrls: ['./master.css']
})
export class PaymoDashboardComponent implements OnInit {
  activeNav = 'transfers';
  modalId: string | null = null;
  modalPayload: any = null;
  toasts: { id: number; msg: string; type: string }[] = [];
  searchQuery = '';

  // Form states for modals
  transferStep = 0;
  transferForm = {
    amount: '', currency: 'KES', rail: 'PesaLink', recipient: '', recipientAccount: '',
    recipientBank: 'KCB Bank', recipientName: '', reason: '', reference: ''
  };
  transferPin = '';
  transferPinError = false;
  transferLoading = false;

  mpesaPhone = '';
  mpesaAmount = '';
  mpesaSent = false;
  mpesaLoading = false;

  bulkStep = 0;
  bulkFileName = '';

  verifyStep = 0;
  fxStep = 0;
  fxAmount = '2000';
  fxFrom = 'USD';
  fxTo = 'EUR';
  fxRate = 0.9234;

  railTab = 'overview';
  reportTab = 'templates';
  reportTemplate = '';

  scheduleStep = 0;

  autoReplenishEnabled = true;

  // Mock Data
  adminUser = { name: 'Joseph Mwangi', role: 'Chief Operations Officer', initials: 'JM', email: 'j.mwangi@paymo.io' };
  systemStatus = { allNormal: true, uptime: 99.98, avgLatency: 47 };

  kpiMetrics = {
    totalBalance: { amount: 12847.92, currency: 'USD', change: 2.4 },
    volume: { amount: 47.2, unit: 'K', change: 12.3 },
    success: { amount: 99.2, unit: '%', change: 0.3, target: 99.0 },
    settlement: { amount: 4.2, unit: 's', realtime: true },
    banks: { amount: 127, change: 3 },
    sub: {
      available: { value: 9240, currency: 'USD' },
      processing: { value: 3200, currency: 'USD' },
      saved: { value: 407, currency: 'USD' },
    }
  };

  tickerItems = [
    { id: '1', amount: 125000, currency: 'KES', sender: 'Safaricom 0722****341', receiver: 'KCB 0123***4567', rail: 'M-Pesa B2B', status: 'completed', timestamp: '14:32:07 EAT', reference: 'PM26KE001A', direction: 'incoming' },
    { id: '2', amount: 4500, currency: 'USD', sender: 'Wise Holdings Ltd', receiver: 'PayMo USD Nostro', rail: 'SWIFT gpi', status: 'processing', timestamp: '14:31:44 EAT', reference: 'PM26US009B', direction: 'incoming' },
    { id: '3', amount: 890000, currency: 'KES', sender: 'PayMo Float', receiver: 'MTN 0772****998', rail: 'PesaLink', status: 'completed', timestamp: '14:30:18 EAT', reference: 'PM26KE002C', direction: 'outgoing' }
  ];
  tickerFilter = 'all';

  attentionItems = [
    { id: 'verifyIdentity', type: 'warn', title: 'Verify identity for SWIFT', desc: 'Upload ID to send over $5,000 internationally. Takes 2 minutes.', actionLabel: 'Verify now' },
    { id: 'viewRecurring', type: 'info', title: 'Recurring: Rent payment', desc: '$1,850 → Landlord · Due in 3 days · Auto-pay enabled', actionLabel: 'View details' },
    { id: 'fxExchange', type: 'success', title: 'FX rate alert triggered', desc: 'USD → EUR at 0.9234. Your target rate. Exchange now?', actionLabel: 'Exchange $2,000' },
    { id: 'fundNostro', type: 'danger', title: 'Stanbic Nostro below threshold', desc: 'Balance KES 8.2M is below KES 10M auto-replenishment trigger.', actionLabel: 'Fund now' }
  ];

  rails = [
    { id: 'mpesa', name: 'M-Pesa', operator: 'Safaricom', region: 'KE', status: 'online', responseTime: 187, successRate: 99.6, volumeToday: 'KES 412M', settlement: 'T+0', uptime: 99.98, connectedEntities: 24000000 },
    { id: 'pesalink', name: 'PesaLink', operator: 'IPSL / KBA', region: 'KE', status: 'online', responseTime: 92, successRate: 99.4, volumeToday: 'KES 184M', settlement: 'Instant', uptime: 99.95, connectedEntities: 34 },
    { id: 'rtgs', name: 'RTGS', operator: 'CBK / KEPSS', region: 'KE', status: 'online', responseTime: 420, successRate: 99.9, volumeToday: 'KES 1.8B', settlement: 'Real-time', uptime: 99.99, connectedEntities: 42 }
  ];
  railRegionFilter = 'ALL';

  liquidityItems = [
    { id: '1', currency: 'KES', institution: 'Safaricom M-Pesa', type: 'Float', balance: 48200000, threshold: 10000000, trend: 'down', color: '#10B981' },
    { id: '2', currency: 'KES', institution: 'KCB Bank', type: 'Nostro', balance: 125600000, threshold: 25000000, trend: 'up', color: '#3B82F6' },
    { id: '6', currency: 'USD', institution: 'Standard Chartered NY', type: 'Nostro', balance: 1420000, threshold: 500000, trend: 'up', color: '#0EA5E9' }
  ];

  pendingQueue = [
    { id: 'q1', type: 'approval', title: 'High-value RTGS transfer', desc: 'Requires second approver', amount: 2500000, currency: 'KES', age: '6 min', priority: 'high' },
    { id: 'q2', type: 'compliance', title: 'AML flag — M-Pesa', desc: 'Velocity check triggered', amount: 845000, currency: 'KES', age: '14 min', priority: 'high' }
  ];
  queueFilter = 'all';

  banks = [
    { id: 'b1', name: 'KCB Bank', country: 'Kenya', balance: 125600000, currency: 'KES', status: 'connected', variant: 'v1' },
    { id: 'b2', name: 'Equity Bank', country: 'Kenya', balance: 89400000, currency: 'KES', status: 'connected', variant: 'v2' }
  ];

  transactions = [
    { id: 't1', reference: 'PM26KE001A', sender: 'Safaricom 0722****341', receiver: 'KCB 0123***4567', amount: 125000, currency: 'KES', rail: 'M-Pesa', status: 'completed', date: 'Today 14:32', direction: 'in', fee: 125 }
  ];
  txFilter = 'all';

  fxRates = [
    { pair: 'USD/KES', rate: 129.45, change: -0.32 },
    { pair: 'EUR/KES', rate: 140.82, change: 0.18 },
    { pair: 'GBP/KES', rate: 163.21, change: -0.14 }
  ];

  revenue = { today: { fees: 42800, fx: 18200, commission: 12400, total: 73400, currency: 'KES' } };

  reportTemplates = [
    { id: 'r1', name: 'Daily Transaction Summary', schedule: 'Daily 06:00 EAT', recipients: 4, format: 'PDF + XLSX' },
    { id: 'r2', name: 'Weekly Compliance Report', schedule: 'Monday 08:00', recipients: 2, format: 'PDF' }
  ];

  ngOnInit() {}

  openModal(id: string, payload?: any) {
    this.modalId = id;
    this.modalPayload = payload;
    
    // Reset specific modal states
    if (id === 'newTransfer') { this.transferStep = 0; this.transferPin = ''; }
    if (id === 'mpesaSTK') { this.mpesaSent = false; this.mpesaPhone = ''; this.mpesaAmount = ''; }
    if (id === 'bulkUpload') { this.bulkStep = 0; }
    if (id === 'verifyIdentity') { this.verifyStep = 0; }
    if (id === 'fxExchange') { this.fxStep = 0; }
    if (id === 'schedule') { this.scheduleStep = 0; }
  }

  closeModal() {
    this.modalId = null;
    this.modalPayload = null;
  }

  showToastMsg(msg: string, type: 'success' | 'error' | 'warn' = 'success') {
    const id = Date.now();
    this.toasts.push({ id, msg, type });
    setTimeout(() => {
      this.toasts = this.toasts.filter(t => t.id !== id);
    }, 3500);
  }

  getFilteredTicker() {
    if (this.tickerFilter === 'all') return this.tickerItems;
    return this.tickerItems.filter(t => t.rail.includes(this.tickerFilter));
  }

  getFilteredRails() {
    if (this.railRegionFilter === 'ALL') return this.rails;
    return this.rails.filter(r => r.region === this.railRegionFilter);
  }

  getFilteredQueue() {
    if (this.queueFilter === 'all') return this.pendingQueue;
    return this.pendingQueue.filter(q => q.type === this.queueFilter);
  }

  getFilteredTx() {
    if (this.txFilter === 'all') return this.transactions;
    return this.transactions.filter(t => t.status === this.txFilter);
  }

  // Transfer Modal Methods
  handlePinKey(k: string) {
    if (this.transferPin.length < 6) {
      this.transferPin += k;
      this.transferPinError = false;
      if (this.transferPin.length === 6) {
        setTimeout(() => {
          if (this.transferPin === '123456') {
            this.transferStep = 4;
          } else {
            this.transferPinError = true;
            setTimeout(() => { this.transferPin = ''; this.transferPinError = false; }, 600);
          }
        }, 300);
      }
    }
  }

  backTransferPin() {
    this.transferPin = this.transferPin.slice(0, -1);
  }

  // M-Pesa STK
  sendMpesa() {
    this.mpesaLoading = true;
    setTimeout(() => {
      this.mpesaLoading = false;
      this.mpesaSent = true;
    }, 1500);
  }

  // Utils
  Math = Math;
  parseFloat = parseFloat;
}
