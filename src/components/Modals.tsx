import React, { useState } from 'react';
import {
  X, ArrowRight, Check, AlertTriangle, Info, CheckCircle, XCircle,
  Clock, Shield, FileUp, Calendar, FileText,
  Eye, ChevronRight,
  Activity, ShieldCheck,
  Download, RefreshCw, Lock, Smartphone, User, Mail, Phone, MapPin,
  Settings as SettingsIcon,
  Copy, ExternalLink, Edit, Plus
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';

type ModalProps = {
  modalId: string | null;
  payload?: any;
  onClose: () => void;
  onOpen: (id: string, payload?: any) => void;
  showToast: (msg: string, type: 'success' | 'error' | 'warn') => void;
};

// ---------- Modal Wrapper ----------
const ModalShell: React.FC<{
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  title: string;
  subtitle?: string;
  onClose: () => void;
  footer?: React.ReactNode;
  children: React.ReactNode;
}> = ({ size = 'md', title, subtitle, onClose, footer, children }) => (
  <div className="pm-modal-backdrop" onClick={onClose}>
    <div className={`pm-modal ${size}`} onClick={(e) => e.stopPropagation()}>
      <div className="pm-modal-head">
        <div>
          <div className="title">{title}</div>
          {subtitle && <div className="subtitle">{subtitle}</div>}
        </div>
        <button className="pm-modal-close" onClick={onClose}>
          <X size={16} />
        </button>
      </div>
      <div className="pm-modal-body">{children}</div>
      {footer && <div className="pm-modal-foot">{footer}</div>}
    </div>
  </div>
);

// ---------- Steps Indicator ----------
const StepsIndicator: React.FC<{ steps: string[]; current: number }> = ({ steps, current }) => (
  <div className="pm-steps">
    {steps.map((s, i) => (
      <div key={i} className={`pm-step ${i < current ? 'done' : i === current ? 'active' : ''}`}>
        <div className="num">{i < current ? <Check size={14} /> : i + 1}</div>
        <div className="lbl">{s}</div>
      </div>
    ))}
  </div>
);

// ============================================================
// MODAL 1: New Transfer (Multi-step)
// ============================================================
const NewTransferModal: React.FC<ModalProps> = ({ onClose, showToast: _showToast }) => {
  const [step, setStep] = useState(0);
  const [_loading, _setLoading] = useState(false);
  const [form, setForm] = useState({
    amount: '', currency: 'KES', rail: 'PesaLink', recipient: '', recipientAccount: '',
    recipientBank: 'KCB Bank', recipientName: '', reason: '', reference: ''
  });
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);

  const steps = ['Amount', 'Recipient', 'Review', 'Security', 'Confirm'];

  const handleKey = (k: string) => {
    if (pin.length < 6) {
      const newPin = pin + k;
      setPin(newPin);
      setPinError(false);
      if (newPin.length === 6) {
        setTimeout(() => {
          if (newPin === '123456') {
            setStep(4);
          } else {
            setPinError(true);
            setTimeout(() => { setPin(''); setPinError(false); }, 600);
          }
        }, 300);
      }
    }
  };

  // submit used internally via step navigation
  void _loading;
  void _setLoading;

  return (
    <ModalShell size="lg" title="Send Money" subtitle="Multi-rail transfer · Bank-to-Bank" onClose={onClose}>
      <StepsIndicator steps={steps} current={step} />

      {step === 0 && (
        <div>
          <h3 style={{marginBottom: 16, fontSize: 16, fontWeight: 700}}>Transfer Amount</h3>
          <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14}}>
            <div>
              <label className="pm-form-label">Amount</label>
              <input className="pm-form-input" placeholder="0.00" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} style={{fontSize: 20, fontFamily: 'var(--pm-font-display)', fontWeight: 700}} />
            </div>
            <div>
              <label className="pm-form-label">Currency</label>
              <select className="pm-form-select" value={form.currency} onChange={e => setForm({...form, currency: e.target.value})}>
                <option>KES</option><option>USD</option><option>EUR</option><option>GBP</option><option>UGX</option><option>TZS</option><option>RWF</option>
              </select>
            </div>
          </div>
          <div className="pm-form-hint">Available balance: {form.currency} 9,240.00</div>

          <div style={{marginTop: 20}}>
            <label className="pm-form-label">Payment Rail</label>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10}}>
              {['PesaLink', 'M-Pesa', 'RTGS', 'EFT', 'SWIFT', 'PAPSS'].map(r => (
                <div key={r} onClick={() => setForm({...form, rail: r})} style={{padding: 14, border: form.rail === r ? '2px solid var(--pm-primary)' : '1px solid var(--pm-border)', borderRadius: 12, cursor: 'pointer', background: form.rail === r ? 'rgba(79, 70, 229, 0.05)' : 'white', textAlign: 'center', fontWeight: 600, fontSize: 13}}>
                  {r}
                  <div style={{fontSize: 10, color: 'var(--pm-muted)', marginTop: 4}}>
                    {r === 'PesaLink' ? '< 7s · KES 18' : r === 'M-Pesa' ? '< 10s · KES 12' : r === 'RTGS' ? 'Instant · KES 250' : r === 'EFT' ? 'T+1 · KES 8' : r === 'SWIFT' ? 'T+1..5 · $22' : '< 120s · KES 180'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{marginTop: 20, padding: 14, background: 'var(--pm-info-soft)', borderRadius: 10, display: 'flex', gap: 10, fontSize: 12}}>
            <Info size={16} color="var(--pm-info)" />
            <div>
              <strong>Recommended:</strong> PesaLink offers the best balance of speed and cost for KES transfers under KES 1M.
            </div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div>
          <h3 style={{marginBottom: 16, fontSize: 16, fontWeight: 700}}>Recipient Details</h3>
          <div className="pm-form-grid">
            <div>
              <label className="pm-form-label">Recipient Name</label>
              <input className="pm-form-input" placeholder="Full legal name" value={form.recipientName} onChange={e => setForm({...form, recipientName: e.target.value})} />
            </div>
            <div>
              <label className="pm-form-label">Recipient Bank / Network</label>
              <select className="pm-form-select" value={form.recipientBank} onChange={e => setForm({...form, recipientBank: e.target.value})}>
                {['KCB Bank', 'Equity Bank', 'Co-op Bank', 'Stanbic', 'NCBA', 'DTB', 'ABSA', 'M-Pesa', 'Airtel Money'].map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="pm-form-label">Account / Phone Number</label>
              <input className="pm-form-input" placeholder="e.g. 1234567890" value={form.recipientAccount} onChange={e => setForm({...form, recipientAccount: e.target.value})} />
              <div className="pm-form-hint">Auto-validated via PesaLink directory</div>
            </div>
            <div>
              <label className="pm-form-label">Reference / Reason</label>
              <input className="pm-form-input" placeholder="e.g. Invoice payment" value={form.reference} onChange={e => setForm({...form, reference: e.target.value})} />
            </div>
          </div>

          <div style={{marginTop: 20}}>
            <label className="pm-form-label">Recent Recipients</label>
            <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
              {[
                { name: 'Jane Muthoni', account: 'KCB 0123***4567', rail: 'PesaLink' },
                { name: 'Peter Ochieng', account: 'M-Pesa 0722***341', rail: 'M-Pesa' },
                { name: 'Acme Ltd', account: 'Equity 201400***12', rail: 'RTGS' },
              ].map((r, i) => (
                <div key={i} onClick={() => setForm({...form, recipientName: r.name, recipientAccount: r.account, recipientBank: r.account.split(' ')[0]})} style={{padding: 12, border: '1px solid var(--pm-border)', borderRadius: 10, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                    <div style={{width: 36, height: 36, borderRadius: 10, background: 'var(--pm-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700}}>{r.name.substring(0,2).toUpperCase()}</div>
                    <div>
                      <div style={{fontWeight: 600, fontSize: 13}}>{r.name}</div>
                      <div style={{fontSize: 11, color: 'var(--pm-muted)'}}>{r.account} · {r.rail}</div>
                    </div>
                  </div>
                  <ChevronRight size={16} color="var(--pm-muted)" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h3 style={{marginBottom: 16, fontSize: 16, fontWeight: 700}}>Review Transfer</h3>
          <div style={{background: 'linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 100%)', padding: 20, borderRadius: 14, marginBottom: 20}}>
            <div style={{fontSize: 12, color: 'var(--pm-ink-soft)'}}>You are sending</div>
            <div style={{fontFamily: 'var(--pm-font-display)', fontSize: 32, fontWeight: 700, marginTop: 4}}>{form.currency} {form.amount || '0.00'}</div>
            <div style={{fontSize: 12, color: 'var(--pm-muted)', marginTop: 4}}>via {form.rail}</div>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
            {[
              { l: 'Recipient', v: form.recipientName || '—' },
              { l: 'Bank / Network', v: form.recipientBank },
              { l: 'Account', v: form.recipientAccount || '—' },
              { l: 'Reference', v: form.reference || '—' },
              { l: 'Fee', v: `${form.currency} ${form.rail === 'RTGS' ? 250 : form.rail === 'M-Pesa' ? 12 : 18}` },
              { l: 'ETA', v: form.rail === 'PesaLink' ? '< 7 seconds' : form.rail === 'M-Pesa' ? '< 10 seconds' : form.rail === 'RTGS' ? 'Real-time' : form.rail === 'EFT' ? 'T+1' : 'T+1..5' },
            ].map((f, i) => (
              <div key={i}>
                <div style={{fontSize: 11, color: 'var(--pm-muted)', textTransform: 'uppercase', letterSpacing: 0.04, fontWeight: 600}}>{f.l}</div>
                <div style={{fontWeight: 600, fontSize: 14, marginTop: 4}}>{f.v}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop: 20, padding: 12, background: 'var(--pm-warning-soft)', borderRadius: 10, fontSize: 12, display: 'flex', gap: 10}}>
            <AlertTriangle size={16} color="#B45309" />
            <div>
              <strong>Double-check:</strong> Transfers via {form.rail} cannot be reversed once confirmed. Ensure recipient details are correct.
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div style={{textAlign: 'center'}}>
          <h3 style={{marginBottom: 8, fontSize: 18, fontWeight: 700}}>Enter Security PIN</h3>
          <p style={{color: 'var(--pm-muted)', fontSize: 13, marginBottom: 20}}>Enter your 6-digit transaction PIN to authorize</p>
          <div className="pm-pin-display">
            {[0,1,2,3,4,5].map(i => (
              <div key={i} className={`pm-pin-dot ${pin.length > i ? 'filled' : ''} ${pinError ? 'error' : ''}`}>
                {pin[i] && !pinError ? '●' : ''}
              </div>
            ))}
          </div>
          <div className="pm-keypad">
            {['1','2','3','4','5','6','7','8','9','Cancel','0','Back'].map(k => (
              <button key={k} className={`pm-key ${k === 'Cancel' || k === 'Back' ? 'special' : ''}`} onClick={() => {
                if (k === 'Cancel') { setPin(''); onClose(); }
                else if (k === 'Back') setPin(pin.slice(0, -1));
                else handleKey(k);
              }}>{k}</button>
            ))}
          </div>
          <div style={{marginTop: 20, fontSize: 12, color: 'var(--pm-muted)'}}>
            <Lock size={12} style={{verticalAlign: 'middle', marginRight: 4}} />
            Test PIN: 123456
          </div>
        </div>
      )}

      {step === 4 && (
        <div style={{textAlign: 'center', padding: '20px 0'}}>
          <div style={{width: 80, height: 80, borderRadius: '50%', background: 'var(--pm-accent)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px'}}>
            <Check size={40} />
          </div>
          <h3 style={{fontSize: 22, fontWeight: 700, marginBottom: 8}}>Transfer Confirmed</h3>
          <p style={{color: 'var(--pm-ink-soft)', fontSize: 14, marginBottom: 4}}>Your transfer has been submitted</p>
          <p style={{color: 'var(--pm-muted)', fontSize: 13, fontFamily: 'monospace'}}>Reference: PM26KE{Math.floor(Math.random()*10000).toString().padStart(4,'0')}</p>
          <div style={{background: 'var(--pm-surface-2)', padding: 16, borderRadius: 12, margin: '20px 0', textAlign: 'left'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 8}}>
              <span style={{color: 'var(--pm-muted)', fontSize: 12}}>Amount</span>
              <span style={{fontWeight: 700}}>{form.currency} {form.amount}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 8}}>
              <span style={{color: 'var(--pm-muted)', fontSize: 12}}>Recipient</span>
              <span style={{fontWeight: 600}}>{form.recipientName}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <span style={{color: 'var(--pm-muted)', fontSize: 12}}>ETA</span>
              <span style={{fontWeight: 600, color: 'var(--pm-accent)'}}>{form.rail === 'PesaLink' ? '< 7 seconds' : 'T+1'}</span>
            </div>
          </div>
        </div>
      )}

      <div className="pm-modal-foot">
        <div className="left">
          {step < 3 && `Step ${step + 1} of ${steps.length}`}
          {step === 3 && 'Secure authorization required'}
          {step === 4 && '✓ Complete'}
        </div>
        <div className="right">
          {step > 0 && step < 3 && <button className="pm-btn secondary" onClick={() => setStep(step - 1)}>Back</button>}
          {step < 3 && <button className="pm-btn primary" onClick={() => setStep(step + 1)} disabled={step === 0 && !form.amount}>Continue <ChevronRight size={14} /></button>}
          {step === 4 && <button className="pm-btn primary" onClick={onClose}>Done</button>}
        </div>
      </div>
    </ModalShell>
  );
};

// ============================================================
// MODAL 2: M-Pesa STK Push
// ============================================================
const MpesaModal: React.FC<ModalProps> = ({ onClose, showToast }) => {
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  void showToast;

  const send = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  return (
    <ModalShell size="md" title="M-Pesa STK Push" subtitle="Send payment request to customer phone" onClose={onClose}>
      {!sent ? (
        <div>
          <div style={{padding: 20, background: 'linear-gradient(135deg, #DCFCE7 0%, #BBF7D0 100%)', borderRadius: 14, marginBottom: 20, textAlign: 'center'}}>
            <div style={{fontSize: 40, marginBottom: 8}}>📱</div>
            <div style={{fontWeight: 700, fontSize: 16}}>Push a payment prompt</div>
            <div style={{fontSize: 13, color: 'var(--pm-ink-soft)', marginTop: 4}}>Customer receives an M-Pesa prompt on their phone</div>
          </div>
          <div className="pm-form-grid">
            <div>
              <label className="pm-form-label">Customer Phone</label>
              <div style={{position: 'relative'}}>
                <Phone size={14} style={{position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--pm-muted)'}} />
                <input className="pm-form-input" style={{paddingLeft: 36}} placeholder="0722 341 XXX" value={phone} onChange={e => setPhone(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="pm-form-label">Amount (KES)</label>
              <input className="pm-form-input" placeholder="0.00" value={amount} onChange={e => setAmount(e.target.value)} />
            </div>
          </div>
          <div style={{marginTop: 14}}>
            <label className="pm-form-label">Account Reference</label>
            <input className="pm-form-input" placeholder="e.g. INV-2026-001" />
            <div className="pm-form-hint">Shown on customer's M-Pesa prompt</div>
          </div>
          <div style={{marginTop: 14}}>
            <label className="pm-form-label">Description</label>
            <input className="pm-form-input" placeholder="e.g. Payment for services" />
          </div>
        </div>
      ) : (
        <div style={{textAlign: 'center', padding: '20px 0'}}>
          <div style={{width: 80, height: 80, borderRadius: '50%', background: 'var(--pm-accent)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px'}}>
            <Smartphone size={40} />
          </div>
          <h3 style={{fontSize: 20, fontWeight: 700}}>STK Push Sent</h3>
          <p style={{color: 'var(--pm-ink-soft)', marginTop: 8}}>M-Pesa prompt delivered to <strong>{phone}</strong></p>
          <div style={{marginTop: 16, padding: 14, background: 'var(--pm-warning-soft)', borderRadius: 10, fontSize: 12}}>
            Waiting for customer to enter M-Pesa PIN. Auto-expires in 90 seconds.
          </div>
        </div>
      )}
      <div className="pm-modal-foot">
        <div className="left">{!sent && `Fee: KES 12 · settles T+0`}</div>
        <div className="right">
          <button className="pm-btn secondary" onClick={onClose}>Cancel</button>
          {!sent && <button className="pm-btn success" onClick={send} disabled={!phone || !amount || loading}>
            {loading ? <><div className="spinner" />Sending…</> : <>Send STK Push <Smartphone size={14} /></>}
          </button>}
          {sent && <button className="pm-btn primary" onClick={() => { showToast('STK Push request completed', 'success'); onClose(); }}>Close</button>}
        </div>
      </div>
    </ModalShell>
  );
};

// ============================================================
// MODAL 3: Bulk Upload (Multi-step with tabs)
// ============================================================
const BulkUploadModal: React.FC<ModalProps> = ({ onClose, showToast }) => {
  const [step, setStep] = useState(0);
  const [fileName, setFileName] = useState('');
  const steps = ['Upload', 'Validate', 'Preview', 'Confirm'];

  const rows = [
    { name: 'Jane Muthoni', account: '0123456789', bank: 'KCB', amount: 25000, status: 'valid' },
    { name: 'Peter Ochieng', account: '0722341XXX', bank: 'M-Pesa', amount: 15000, status: 'valid' },
    { name: 'Acme Ltd', account: '20140012345', bank: 'Equity', amount: 185000, status: 'valid' },
    { name: 'John Doe', account: 'INVALID-IBAN', bank: 'Stanbic', amount: 42000, status: 'invalid' },
    { name: 'Mary Wanjiku', account: '0711556XXX', bank: 'M-Pesa', amount: 8500, status: 'valid' },
  ];

  return (
    <ModalShell size="lg" title="Bulk Upload Transfers" subtitle="CSV/Excel batch transfers" onClose={onClose}>
      <StepsIndicator steps={steps} current={step} />

      {step === 0 && (
        <div>
          <div style={{border: '2px dashed var(--pm-border)', borderRadius: 14, padding: 48, textAlign: 'center', cursor: 'pointer', background: 'var(--pm-surface-2)'}} onClick={() => { setFileName('transfers_jan2026.csv'); setStep(1); }}>
            <FileUp size={40} color="var(--pm-primary)" style={{margin: '0 auto 12px'}} />
            <div style={{fontWeight: 700, fontSize: 16}}>Drop CSV/Excel file here</div>
            <div style={{color: 'var(--pm-muted)', fontSize: 13, marginTop: 4}}>or click to browse · Max 10,000 rows</div>
            <button className="pm-btn primary" style={{marginTop: 16}}>Select File</button>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginTop: 20}}>
            <div style={{padding: 14, background: 'var(--pm-surface-2)', borderRadius: 10, cursor: 'pointer'}} onClick={() => showToast('Template downloaded', 'success')}>
              <Download size={18} color="var(--pm-primary)" />
              <div style={{fontWeight: 600, fontSize: 13, marginTop: 8}}>Download Template</div>
              <div style={{fontSize: 11, color: 'var(--pm-muted)'}}>CSV format guide</div>
            </div>
            <div style={{padding: 14, background: 'var(--pm-surface-2)', borderRadius: 10, cursor: 'pointer'}}>
              <FileText size={18} color="var(--pm-accent)" />
              <div style={{fontWeight: 600, fontSize: 13, marginTop: 8}}>Sample File</div>
              <div style={{fontSize: 11, color: 'var(--pm-muted)'}}>Example with 5 rows</div>
            </div>
            <div style={{padding: 14, background: 'var(--pm-surface-2)', borderRadius: 10, cursor: 'pointer'}}>
              <ShieldCheck size={18} color="var(--pm-warning)" />
              <div style={{fontWeight: 600, fontSize: 13, marginTop: 8}}>Validation Rules</div>
              <div style={{fontSize: 11, color: 'var(--pm-muted)'}}>Required fields</div>
            </div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div>
          <div style={{padding: 16, background: 'var(--pm-accent-soft)', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20}}>
            <CheckCircle size={24} color="var(--pm-accent)" />
            <div>
              <div style={{fontWeight: 700}}>{fileName}</div>
              <div style={{fontSize: 12, color: 'var(--pm-ink-soft)'}}>240 rows · 2.4 MB · CSV</div>
            </div>
          </div>
          <h4 style={{marginBottom: 12}}>Validation Results</h4>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20}}>
            {[
              { l: 'Total rows', v: 240, c: 'var(--pm-info)' },
              { l: 'Valid', v: 233, c: 'var(--pm-accent)' },
              { l: 'Warnings', v: 0, c: 'var(--pm-warning)' },
              { l: 'Errors', v: 7, c: 'var(--pm-danger)' },
            ].map((s, i) => (
              <div key={i} style={{padding: 14, background: 'var(--pm-surface-2)', borderRadius: 10, textAlign: 'center'}}>
                <div style={{fontFamily: 'var(--pm-font-display)', fontSize: 28, fontWeight: 700, color: s.c}}>{s.v}</div>
                <div style={{fontSize: 11, color: 'var(--pm-muted)', textTransform: 'uppercase', fontWeight: 600}}>{s.l}</div>
              </div>
            ))}
          </div>
          <div style={{padding: 14, background: 'var(--pm-danger-soft)', borderRadius: 10, fontSize: 13}}>
            <strong>7 rows failed validation</strong> — Invalid IBAN format (3), Missing recipient name (2), Amount exceeds limit (2)
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h4 style={{marginBottom: 12}}>Preview (showing 5 of 233 valid rows)</h4>
          <div style={{maxHeight: 300, overflow: 'auto'}}>
            <table className="pm-table">
              <thead>
                <tr><th>Name</th><th>Account</th><th>Bank</th><th>Amount</th><th>Status</th></tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    <td style={{fontWeight: 600}}>{r.name}</td>
                    <td style={{fontFamily: 'monospace', fontSize: 12}}>{r.account}</td>
                    <td>{r.bank}</td>
                    <td style={{fontWeight: 700}}>KES {r.amount.toLocaleString()}</td>
                    <td><span className={`pm-status-pill ${r.status === 'valid' ? 'completed' : 'failed'}`}><span className="d" />{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{marginTop: 14, padding: 12, background: 'var(--pm-info-soft)', borderRadius: 10, fontSize: 12}}>
            <Info size={14} color="var(--pm-info)" style={{verticalAlign: 'middle', marginRight: 6}} />
            Total payout: <strong>KES 275,500</strong> · Fee: <strong>KES 498</strong> · Settlement: T+0
          </div>
        </div>
      )}

      {step === 3 && (
        <div style={{textAlign: 'center'}}>
          <div style={{padding: 20, background: 'var(--pm-accent-soft)', borderRadius: 14, marginBottom: 20}}>
            <CheckCircle size={48} color="var(--pm-accent)" />
            <h3 style={{marginTop: 12, fontSize: 22, fontWeight: 700}}>Ready to Process</h3>
            <p style={{color: 'var(--pm-ink-soft)', marginTop: 4}}>233 transfers · KES 275,500</p>
          </div>
          <div style={{textAlign: 'left', padding: 16, background: 'var(--pm-surface-2)', borderRadius: 12}}>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 8}}>
              <span style={{color: 'var(--pm-muted)', fontSize: 12}}>Processing rail</span>
              <span style={{fontWeight: 600}}>Mixed (PesaLink, M-Pesa, RTGS)</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 8}}>
              <span style={{color: 'var(--pm-muted)', fontSize: 12}}>Batch ID</span>
              <span style={{fontWeight: 600, fontFamily: 'monospace'}}>BATCH-2026-01-24-001</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <span style={{color: 'var(--pm-muted)', fontSize: 12}}>Requires approval</span>
              <span style={{fontWeight: 600, color: 'var(--pm-warning)'}}>Yes (second approver)</span>
            </div>
          </div>
        </div>
      )}

      <div className="pm-modal-foot">
        <div className="left">{step < 3 ? `Step ${step + 1} of ${steps.length}` : 'Final confirmation'}</div>
        <div className="right">
          {step > 0 && <button className="pm-btn secondary" onClick={() => setStep(step - 1)}>Back</button>}
          {step < 3 && <button className="pm-btn primary" onClick={() => setStep(step + 1)}>Continue <ChevronRight size={14} /></button>}
          {step === 3 && <button className="pm-btn success" onClick={() => { showToast('Batch uploaded and pending approval', 'success'); onClose(); }}>Submit for Approval</button>}
        </div>
      </div>
    </ModalShell>
  );
};

// ============================================================
// MODAL 4: Transaction Detail Drawer (Large)
// ============================================================
const TransactionDetailModal: React.FC<ModalProps> = ({ payload, onClose, onOpen }) => {
  const t = payload || {};
  return (
    <ModalShell size="xl" title={`Transaction ${t.reference || 'PM26KE001A'}`} subtitle="Full transaction detail" onClose={onClose}>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20}}>
        <div>
          <h4 style={{marginBottom: 12}}>Overview</h4>
          <div style={{background: 'linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 100%)', padding: 20, borderRadius: 14, marginBottom: 16, textAlign: 'center'}}>
            <div style={{fontSize: 12, color: 'var(--pm-ink-soft)'}}>Amount</div>
            <div style={{fontFamily: 'var(--pm-font-display)', fontSize: 32, fontWeight: 700, marginTop: 4}}>{t.currency || 'KES'} {(t.amount || 125000).toLocaleString()}</div>
            <span className={`pm-status-pill ${t.status || 'completed'}`} style={{marginTop: 8, display: 'inline-flex'}}><span className="d" /> {t.status || 'completed'}</span>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12}}>
            {[
              { l: 'Reference', v: t.reference || 'PM26KE001A' },
              { l: 'Date', v: t.timestamp || 'Today 14:32:07 EAT' },
              { l: 'Rail', v: t.rail || 'M-Pesa B2B' },
              { l: 'Direction', v: t.direction === 'outgoing' ? 'Outgoing' : 'Incoming' },
              { l: 'Fee', v: `KES ${(t.amount || 125000) * 0.001}` },
              { l: 'FX Rate', v: t.currency === 'KES' ? '1.000' : '129.45' },
            ].map((f, i) => (
              <div key={i}>
                <div style={{fontSize: 11, color: 'var(--pm-muted)', textTransform: 'uppercase', fontWeight: 600}}>{f.l}</div>
                <div style={{fontWeight: 600, fontSize: 13, marginTop: 4, fontFamily: f.l === 'Reference' ? 'monospace' : 'inherit'}}>{f.v}</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 style={{marginBottom: 12}}>Parties</h4>
          <div style={{padding: 14, background: 'var(--pm-surface-2)', borderRadius: 12, marginBottom: 12}}>
            <div style={{fontSize: 11, color: 'var(--pm-muted)', textTransform: 'uppercase', fontWeight: 600}}>Sender</div>
            <div style={{fontWeight: 700, fontSize: 15, marginTop: 4}}>{t.sender || 'Safaricom 0722****341'}</div>
            <div style={{fontSize: 12, color: 'var(--pm-ink-soft)'}}>{t.senderType === 'mpesa' ? 'M-Pesa Mobile' : t.senderType === 'bank' ? 'Bank Account' : 'PayPal'}</div>
          </div>
          <div style={{padding: 14, background: 'var(--pm-surface-2)', borderRadius: 12}}>
            <div style={{fontSize: 11, color: 'var(--pm-muted)', textTransform: 'uppercase', fontWeight: 600}}>Receiver</div>
            <div style={{fontWeight: 700, fontSize: 15, marginTop: 4}}>{t.receiver || 'KCB 0123***4567'}</div>
            <div style={{fontSize: 12, color: 'var(--pm-ink-soft)'}}>Jane Muthoni</div>
          </div>

          <h4 style={{margin: '20px 0 12px'}}>Timeline</h4>
          <div style={{position: 'relative', paddingLeft: 24}}>
            <div style={{position: 'absolute', left: 8, top: 0, bottom: 0, width: 2, background: 'var(--pm-border)'}} />
            {[
              { t: '14:32:05', e: 'Transaction initiated', s: 'done' },
              { t: '14:32:06', e: 'Payer authenticated', s: 'done' },
              { t: '14:32:07', e: 'Funds settled to receiver', s: 'done' },
              { t: '14:32:07', e: 'Confirmation sent to both parties', s: 'done' },
            ].map((ev, i) => (
              <div key={i} style={{position: 'relative', marginBottom: 12, paddingBottom: 4}}>
                <div style={{position: 'absolute', left: -20, top: 4, width: 10, height: 10, borderRadius: '50%', background: ev.s === 'done' ? 'var(--pm-accent)' : 'var(--pm-border)', border: '2px solid white'}} />
                <div style={{fontSize: 11, color: 'var(--pm-muted)'}}>{ev.t}</div>
                <div style={{fontSize: 13, fontWeight: 500}}>{ev.e}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pm-divider" />

      <div style={{display: 'flex', gap: 8, justifyContent: 'flex-end'}}>
        <button className="pm-btn secondary"><Copy size={14} /> Copy reference</button>
        <button className="pm-btn secondary"><Download size={14} /> Receipt</button>
        <button className="pm-btn secondary" onClick={() => onOpen('disputeModal', t)}><AlertTriangle size={14} /> Dispute</button>
        <button className="pm-btn primary"><ExternalLink size={14} /> View in ledger</button>
      </div>
    </ModalShell>
  );
};

// ============================================================
// MODAL 5: Verify Identity for SWIFT
// ============================================================
const VerifyIdentityModal: React.FC<ModalProps> = ({ onClose, showToast }) => {
  const [step, setStep] = useState(0);
  const [_vLoading, _vSetLoading] = useState(false);
  void _vLoading; void _vSetLoading;

  return (
    <ModalShell size="md" title="Verify Identity for SWIFT" subtitle="Required for international transfers > $5,000" onClose={onClose}>
      <StepsIndicator steps={['Document', 'Selfie', 'Review']} current={step} />
      {step === 0 && (
        <div>
          <h4 style={{marginBottom: 12}}>Upload Government ID</h4>
          <div style={{border: '2px dashed var(--pm-border)', borderRadius: 14, padding: 32, textAlign: 'center', background: 'var(--pm-surface-2)'}}>
            <div style={{fontSize: 40}}>🪪</div>
            <div style={{fontWeight: 600, marginTop: 8}}>Passport, National ID, or Driver's License</div>
            <div style={{color: 'var(--pm-muted)', fontSize: 12, marginTop: 4}}>Front & back · JPG, PNG, or PDF · Max 10MB</div>
            <button className="pm-btn primary" style={{marginTop: 12}} onClick={() => setStep(1)}>Upload ID</button>
          </div>
          <div style={{marginTop: 16, padding: 12, background: 'var(--pm-info-soft)', borderRadius: 10, fontSize: 12, display: 'flex', gap: 10}}>
            <Info size={16} color="var(--pm-info)" />
            <div>Verification takes ~2 minutes. Your data is encrypted and stored securely per CBK guidelines.</div>
          </div>
        </div>
      )}
      {step === 1 && (
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: 80}}>🤳</div>
          <h4 style={{marginTop: 12}}>Take a Selfie</h4>
          <p style={{color: 'var(--pm-muted)', fontSize: 13}}>Hold your ID next to your face in good lighting</p>
          <button className="pm-btn primary" style={{marginTop: 16}} onClick={() => setStep(2)}>Capture Selfie</button>
        </div>
      )}
      {step === 2 && (
        <div style={{textAlign: 'center'}}>
          <div style={{width: 80, height: 80, borderRadius: '50%', background: 'var(--pm-accent)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px'}}>
            <Check size={40} />
          </div>
          <h3 style={{fontSize: 20, fontWeight: 700}}>Verification Submitted</h3>
          <p style={{color: 'var(--pm-ink-soft)', marginTop: 8}}>Our team will review within 24 hours</p>
          <div style={{padding: 14, background: 'var(--pm-surface-2)', borderRadius: 12, marginTop: 16}}>
            <div style={{fontSize: 12, color: 'var(--pm-muted)'}}>Reference</div>
            <div style={{fontFamily: 'monospace', fontWeight: 700}}>VERIFY-2026-01-24-001</div>
          </div>
        </div>
      )}
      <div className="pm-modal-foot">
        <div className="left">KYC · AML compliant</div>
        <div className="right">
          {step < 2 && <button className="pm-btn secondary" onClick={onClose}>Cancel</button>}
          {step === 2 && <button className="pm-btn primary" onClick={() => { showToast('Identity verification submitted', 'success'); onClose(); }}>Done</button>}
        </div>
      </div>
    </ModalShell>
  );
};

// ============================================================
// MODAL 6: FX Exchange
// ============================================================
const FXExchangeModal: React.FC<ModalProps> = ({ onClose, showToast }) => {
  const [step, setStep] = useState(0);
  const [amount, setAmount] = useState('2000');
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('EUR');
  const [rate] = useState(0.9234);
  const [_fxLoading, _fxSetLoading] = useState(false);
  void _fxLoading; void _fxSetLoading;

  const converted = (parseFloat(amount || '0') * rate).toFixed(2);

  return (
    <ModalShell size="md" title="FX Exchange" subtitle="Mid-market rate · No hidden fees" onClose={onClose}>
      <StepsIndicator steps={['Quote', 'Review', 'Confirm']} current={step} />
      {step === 0 && (
        <div>
          <div className="pm-form-grid">
            <div>
              <label className="pm-form-label">You send</label>
              <div style={{display: 'flex', gap: 8}}>
                <input className="pm-form-input" value={amount} onChange={e => setAmount(e.target.value)} style={{fontSize: 20, fontFamily: 'var(--pm-font-display)', fontWeight: 700}} />
                <select className="pm-form-select" value={from} onChange={e => setFrom(e.target.value)} style={{width: 100}}>
                  <option>USD</option><option>EUR</option><option>GBP</option><option>KES</option>
                </select>
              </div>
            </div>
            <div>
              <label className="pm-form-label">You receive</label>
              <div style={{display: 'flex', gap: 8}}>
                <input className="pm-form-input" value={converted} readOnly style={{fontSize: 20, fontFamily: 'var(--pm-font-display)', fontWeight: 700, background: 'var(--pm-surface-2)'}} />
                <select className="pm-form-select" value={to} onChange={e => setTo(e.target.value)} style={{width: 100}}>
                  <option>EUR</option><option>USD</option><option>GBP</option><option>KES</option>
                </select>
              </div>
            </div>
          </div>
          <div style={{display: 'flex', justifyContent: 'center', margin: 16}}>
            <button className="pm-btn secondary" onClick={() => { const t = from; setFrom(to); setTo(t); }}>
              <ArrowRight size={14} /> Swap
            </button>
          </div>
          <div style={{padding: 16, background: 'var(--pm-accent-soft)', borderRadius: 12}}>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 6}}>
              <span style={{fontSize: 12, color: 'var(--pm-ink-soft)'}}>Live rate</span>
              <span style={{fontWeight: 700, fontFamily: 'monospace'}}>1 {from} = {rate} {to}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 6}}>
              <span style={{fontSize: 12, color: 'var(--pm-ink-soft)'}}>Our fee (0.4%)</span>
              <span style={{fontWeight: 600}}>{from} {(parseFloat(amount || '0') * 0.004).toFixed(2)}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', paddingTop: 6, borderTop: '1px dashed var(--pm-border)'}}>
              <span style={{fontSize: 12, color: 'var(--pm-ink-soft)'}}>You save vs. bank</span>
              <span style={{fontWeight: 700, color: 'var(--pm-accent)'}}>{to} 18.40</span>
            </div>
          </div>
          <div style={{marginTop: 16, fontSize: 12, color: 'var(--pm-muted)'}}>
            <Clock size={12} style={{verticalAlign: 'middle', marginRight: 4}} />
            Rate locked for 30 seconds
          </div>
        </div>
      )}
      {step === 1 && (
        <div>
          <h4 style={{marginBottom: 12}}>Review Exchange</h4>
          <div style={{padding: 16, background: 'var(--pm-surface-2)', borderRadius: 12}}>
            <div style={{display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--pm-border)'}}>
              <span style={{color: 'var(--pm-muted)'}}>From</span>
              <span style={{fontWeight: 700}}>{from} {amount}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--pm-border)'}}>
              <span style={{color: 'var(--pm-muted)'}}>To</span>
              <span style={{fontWeight: 700}}>{to} {converted}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--pm-border)'}}>
              <span style={{color: 'var(--pm-muted)'}}>Rate</span>
              <span style={{fontWeight: 600, fontFamily: 'monospace'}}>{rate}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', padding: '10px 0'}}>
              <span style={{color: 'var(--pm-muted)'}}>Settlement</span>
              <span style={{fontWeight: 600}}>Instant</span>
            </div>
          </div>
        </div>
      )}
      {step === 2 && (
        <div style={{textAlign: 'center'}}>
          <div style={{width: 80, height: 80, borderRadius: '50%', background: 'var(--pm-accent)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px'}}>
            <Check size={40} />
          </div>
          <h3 style={{fontSize: 22, fontWeight: 700}}>Exchange Complete</h3>
          <p style={{color: 'var(--pm-ink-soft)'}}>Converted {from} {amount} to {to} {converted}</p>
          <div style={{fontFamily: 'monospace', fontSize: 12, color: 'var(--pm-muted)', marginTop: 8}}>FX-2026-01-24-001</div>
        </div>
      )}
      <div className="pm-modal-foot">
        <div className="left">Mid-market rate · Real-time</div>
        <div className="right">
          {step > 0 && <button className="pm-btn secondary" onClick={() => setStep(step - 1)}>Back</button>}
          {step < 2 && <button className="pm-btn primary" onClick={() => setStep(step + 1)}>Continue <ChevronRight size={14} /></button>}
          {step === 2 && <button className="pm-btn primary" onClick={() => { showToast('FX exchange completed', 'success'); onClose(); }}>Done</button>}
        </div>
      </div>
    </ModalShell>
  );
};

// ============================================================
// MODAL 7: Rail Config
// ============================================================
const RailConfigModal: React.FC<ModalProps> = ({ payload, onClose, showToast }) => {
  const r = payload || {};
  const [tab, setTab] = useState('overview');
  return (
    <ModalShell size="lg" title={`${r.name || 'M-Pesa'} Configuration`} subtitle={`${r.operator || 'Safaricom'} · ${r.region || 'KE'}`} onClose={onClose}>
      <div className="pm-tabs">
        {['overview', 'settings', 'limits', 'fees', 'maintenance', 'logs'].map(t => (
          <button key={t} className={`pm-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>
        ))}
      </div>
      {tab === 'overview' && (
        <div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
            <div className="pm-config-item">
              <label>Health Status</label>
              <div className="value">
                <span className={`pm-chip ${r.status === 'online' ? 'accent' : r.status === 'degraded' ? 'warn' : 'danger'}`}>{r.status}</span>
              </div>
            </div>
            <div className="pm-config-item">
              <label>API Response Time</label>
              <div className="value">{r.responseTime || 187}ms</div>
            </div>
            <div className="pm-config-item">
              <label>Success Rate</label>
              <div className="value" style={{color: 'var(--pm-accent)'}}>{r.successRate || 99.6}%</div>
            </div>
            <div className="pm-config-item">
              <label>Uptime (30d)</label>
              <div className="value">{r.uptime || 99.98}%</div>
            </div>
            <div className="pm-config-item">
              <label>Today's Volume</label>
              <div className="value">{r.volumeToday || 'KES 412M'}</div>
            </div>
            <div className="pm-config-item">
              <label>Connected Entities</label>
              <div className="value">{(r.connectedEntities || 24000000).toLocaleString()}</div>
            </div>
          </div>
          <div style={{marginTop: 20}}>
            <h4 style={{marginBottom: 12}}>API Endpoints</h4>
            <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
              {[
                { m: 'POST', p: '/v1/mpesa/stkpush', s: 142 },
                { m: 'POST', p: '/v1/mpesa/b2c', s: 98 },
                { m: 'GET', p: '/v1/mpesa/status/:ref', s: 67 },
                { m: 'POST', p: '/v1/mpesa/c2b/register', s: 210 },
              ].map((e, i) => (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, padding: 12, background: 'var(--pm-surface-2)', borderRadius: 10, fontFamily: 'monospace', fontSize: 12}}>
                  <span className="pm-chip primary">{e.m}</span>
                  <span style={{flex: 1}}>{e.p}</span>
                  <span style={{color: 'var(--pm-muted)', fontSize: 11}}>{e.s}ms</span>
                  <Copy size={12} color="var(--pm-muted)" style={{cursor: 'pointer'}} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {tab === 'settings' && (
        <div>
          <h4 style={{marginBottom: 12}}>Rail Settings</h4>
          <div className="pm-config-grid">
            {[
              { l: 'Enable STK Push', v: true },
              { l: 'Enable B2C', v: true },
              { l: 'Enable C2B', v: true },
              { l: 'Enable B2B', v: false },
              { l: 'Auto-retry failures', v: true },
              { l: 'Real-time webhooks', v: true },
            ].map((s, i) => (
              <div key={i} className="pm-config-item" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <label style={{margin: 0}}>{s.l}</label>
                <label className="pm-switch"><input type="checkbox" defaultChecked={s.v} onChange={() => showToast('Setting updated', 'success')} /><span className="slider" /></label>
              </div>
            ))}
          </div>
          <div style={{marginTop: 20}}>
            <label className="pm-form-label">Callback URL</label>
            <input className="pm-form-input" defaultValue="https://api.paymo.io/v1/webhooks/mpesa" />
          </div>
          <div style={{marginTop: 14}}>
            <label className="pm-form-label">API Key (Daraja)</label>
            <input className="pm-form-input" type="password" defaultValue="sk_live_51M****************************" />
            <div style={{display: 'flex', gap: 8, marginTop: 8}}>
              <button className="pm-btn secondary" style={{padding: '6px 12px', fontSize: 12}}><Eye size={12} /> Show</button>
              <button className="pm-btn secondary" style={{padding: '6px 12px', fontSize: 12}}><RefreshCw size={12} /> Regenerate</button>
            </div>
          </div>
        </div>
      )}
      {tab === 'limits' && (
        <div>
          <h4 style={{marginBottom: 12}}>Transaction Limits</h4>
          <div className="pm-config-grid">
            {[
              { l: 'Min per transaction', v: 'KES 10' },
              { l: 'Max per transaction', v: 'KES 70,000' },
              { l: 'Daily per customer', v: 'KES 500,000' },
              { l: 'Daily per business', v: 'KES 10,000,000' },
            ].map((l, i) => (
              <div key={i} className="pm-config-item">
                <label>{l.l}</label>
                <div className="value">
                  <input className="pm-form-input" defaultValue={l.v} style={{padding: '4px 8px', fontSize: 14}} />
                  <Edit size={12} color="var(--pm-muted)" style={{cursor: 'pointer'}} />
                </div>
              </div>
            ))}
          </div>
          <div style={{marginTop: 20, padding: 12, background: 'var(--pm-warning-soft)', borderRadius: 10, fontSize: 12, display: 'flex', gap: 10}}>
            <AlertTriangle size={16} color="#B45309" />
            <div>Changes to limits require CBK approval and take 24 hours to propagate.</div>
          </div>
        </div>
      )}
      {tab === 'fees' && (
        <div>
          <h4 style={{marginBottom: 12}}>Fee Structure</h4>
          <table className="pm-table">
            <thead><tr><th>Tier</th><th>Range</th><th>Fee</th><th>% of amount</th></tr></thead>
            <tbody>
              {[
                ['T1', '0 – 100', 'KES 12', '12.0%'],
                ['T2', '101 – 500', 'KES 25', '5.0%'],
                ['T3', '501 – 1,000', 'KES 50', '5.0%'],
                ['T4', '1,001 – 10,000', 'KES 85', '0.85%'],
                ['T5', '10,001 – 50,000', 'KES 150', '0.30%'],
                ['T6', '50,001 – 150,000', 'KES 250', '0.17%'],
                ['T7', '150,001 – 250,000', 'KES 300', '0.12%'],
                ['T8', '250,000+', 'KES 500', '0.20%'],
              ].map((r, i) => (
                <tr key={i}>
                  <td style={{fontWeight: 700}}>{r[0]}</td>
                  <td>KES {r[1]}</td>
                  <td style={{fontWeight: 700}}>{r[2]}</td>
                  <td>{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="pm-btn primary" style={{marginTop: 16}} onClick={() => showToast('Fee structure exported', 'success')}><Download size={14} /> Export CSV</button>
        </div>
      )}
      {tab === 'maintenance' && (
        <div>
          <h4 style={{marginBottom: 12}}>Scheduled Maintenance Windows</h4>
          <div style={{padding: 16, background: 'var(--pm-warning-soft)', borderRadius: 12, marginBottom: 16, border: '1px solid #FCD34D'}}>
            <div style={{fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8}}><AlertTriangle size={16} /> Upcoming: Sunday 02:00 – 04:00 EAT</div>
            <div style={{fontSize: 12, color: 'var(--pm-ink-soft)', marginTop: 4}}>Routine Safaricom Daraja platform maintenance. Expect 10-15 min downtime.</div>
            <button className="pm-btn amber" style={{marginTop: 10, padding: '6px 12px', fontSize: 12}}>Notify customers</button>
          </div>
          <h4 style={{marginBottom: 12}}>Past Maintenance</h4>
          <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
            {[
              { d: 'Jan 14, 2026', dur: '45 min', impact: '2% failed txns' },
              { d: 'Dec 28, 2025', dur: '2 hrs', impact: '8% failed txns' },
              { d: 'Dec 14, 2025', dur: '30 min', impact: '0% impact' },
            ].map((m, i) => (
              <div key={i} style={{padding: 12, background: 'var(--pm-surface-2)', borderRadius: 10, display: 'flex', justifyContent: 'space-between'}}>
                <div>
                  <div style={{fontWeight: 600, fontSize: 13}}>{m.d}</div>
                  <div style={{fontSize: 11, color: 'var(--pm-muted)'}}>Duration: {m.dur}</div>
                </div>
                <div style={{textAlign: 'right'}}>
                  <div style={{fontSize: 12, fontWeight: 600}}>{m.impact}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {tab === 'logs' && (
        <div>
          <h4 style={{marginBottom: 12}}>Recent API Logs</h4>
          <div style={{fontFamily: 'monospace', fontSize: 11, background: '#1E293B', color: '#A7F3D0', padding: 16, borderRadius: 12, maxHeight: 300, overflow: 'auto'}}>
            {[
              { t: '14:32:07', m: '200 POST /stkpush', dur: '187ms' },
              { t: '14:31:44', m: '200 GET /status/PM26KE001A', dur: '67ms' },
              { t: '14:30:18', m: '200 POST /b2c', dur: '210ms' },
              { t: '14:28:55', m: '429 POST /stkpush', dur: '12ms', err: true },
              { t: '14:27:12', m: '500 POST /c2b', dur: '890ms', err: true },
            ].map((l, i) => (
              <div key={i} style={{marginBottom: 6, color: l.err ? '#FCA5A5' : '#A7F3D0'}}>
                <span style={{color: '#64748B'}}>[{l.t}]</span> {l.m} <span style={{color: '#64748B'}}>({l.dur})</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="pm-modal-foot">
        <div className="left">Admin · Last updated 2h ago by J. Mwangi</div>
        <div className="right">
          <button className="pm-btn secondary" onClick={onClose}>Close</button>
          <button className="pm-btn primary" onClick={() => { showToast('Configuration saved', 'success'); onClose(); }}>Save changes</button>
        </div>
      </div>
    </ModalShell>
  );
};

// ============================================================
// MODAL 8: Compliance Review
// ============================================================
const ComplianceModal: React.FC<ModalProps> = ({ onClose, showToast }) => {
  const [_decision, _setDecision] = useState<'approve' | 'reject' | 'escalate' | null>(null);
  const [notes, setNotes] = useState('');
  void _decision; void _setDecision;

  return (
    <ModalShell size="lg" title="AML Compliance Review" subtitle="Flagged transaction requires manual review" onClose={onClose}>
      <div style={{padding: 16, background: 'var(--pm-warning-soft)', borderRadius: 12, marginBottom: 20, border: '1px solid #FCD34D'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <AlertTriangle size={24} color="#B45309" />
          <div>
            <div style={{fontWeight: 700}}>Velocity check triggered</div>
            <div style={{fontSize: 12, color: 'var(--pm-ink-soft)'}}>Sender has made 7 transfers in the last hour totaling KES 2.4M</div>
          </div>
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20}}>
        <div>
          <h4 style={{marginBottom: 12}}>Transaction Details</h4>
          <div style={{background: 'var(--pm-surface-2)', padding: 16, borderRadius: 12}}>
            {[
              { l: 'Reference', v: 'PM26KE003D' },
              { l: 'Amount', v: 'KES 845,000' },
              { l: 'Sender', v: '0722 341 XXX' },
              { l: 'Receiver', v: 'Jane Muthoni' },
              { l: 'Rail', v: 'M-Pesa B2C' },
              { l: 'Flagged by', v: 'AML Engine v3.2' },
              { l: 'Risk score', v: '72/100 (HIGH)' },
            ].map((f, i) => (
              <div key={i} style={{display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < 6 ? '1px solid var(--pm-border)' : 'none'}}>
                <span style={{color: 'var(--pm-muted)', fontSize: 12}}>{f.l}</span>
                <span style={{fontWeight: 600, fontSize: 13, fontFamily: f.l === 'Reference' ? 'monospace' : 'inherit'}}>{f.v}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 style={{marginBottom: 12}}>Customer Profile</h4>
          <div style={{background: 'var(--pm-surface-2)', padding: 16, borderRadius: 12, marginBottom: 16}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12}}>
              <div style={{width: 48, height: 48, borderRadius: '50%', background: 'var(--pm-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700}}>JM</div>
              <div>
                <div style={{fontWeight: 700, fontSize: 15}}>John Muthomi</div>
                <div style={{fontSize: 12, color: 'var(--pm-muted)'}}>Customer since Mar 2024</div>
              </div>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 12}}>
              <div><div style={{color: 'var(--pm-muted)'}}>KYC Status</div><div style={{fontWeight: 600, color: 'var(--pm-accent)'}}>✓ Verified</div></div>
              <div><div style={{color: 'var(--pm-muted)'}}>PEP Status</div><div style={{fontWeight: 600}}>Not PEP</div></div>
              <div><div style={{color: 'var(--pm-muted)'}}>Sanctions</div><div style={{fontWeight: 600, color: 'var(--pm-accent)'}}>Clear</div></div>
              <div><div style={{color: 'var(--pm-muted)'}}>Total volume (30d)</div><div style={{fontWeight: 600}}>KES 4.2M</div></div>
            </div>
          </div>
          <h4 style={{marginBottom: 12}}>AI Recommendation</h4>
          <div style={{padding: 14, background: 'var(--pm-accent-soft)', borderRadius: 10, fontSize: 13, border: '1px solid #86EFAC'}}>
            <strong>Recommendation: Approve</strong>
            <div style={{fontSize: 12, color: 'var(--pm-ink-soft)', marginTop: 4}}>Pattern consistent with historical behavior. No adverse media. Salary inflow detected same day.</div>
          </div>
        </div>
      </div>

      <div style={{marginTop: 20}}>
        <label className="pm-form-label">Reviewer Notes</label>
        <textarea className="pm-form-textarea" placeholder="Add notes for audit trail..." value={notes} onChange={e => setNotes(e.target.value)} />
      </div>

      <div className="pm-modal-foot">
        <div className="left">Requires Level-2 compliance officer</div>
        <div className="right">
          <button className="pm-btn secondary" onClick={onClose}>Postpone</button>
          <button className="pm-btn amber" onClick={() => { showToast('Escalated to senior officer', 'warn'); onClose(); }}><Shield size={14} /> Escalate</button>
          <button className="pm-btn danger" onClick={() => { showToast('Transaction rejected', 'error'); onClose(); }}><XCircle size={14} /> Reject</button>
          <button className="pm-btn success" onClick={() => { showToast('Transaction approved', 'success'); onClose(); }}><CheckCircle size={14} /> Approve</button>
        </div>
      </div>
    </ModalShell>
  );
};

// ============================================================
// MODAL 9: Approval Workflow (Dual Authorization)
// ============================================================
const ApprovalModal: React.FC<ModalProps> = ({ onClose, showToast }) => {
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);

  return (
    <ModalShell size="md" title="High-Value Approval Required" subtitle="Second approver authorization" onClose={onClose}>
      <div style={{padding: 20, background: 'var(--pm-purple-soft)', borderRadius: 14, textAlign: 'center', marginBottom: 20}}>
        <div style={{fontSize: 40}}>🔐</div>
        <div style={{fontWeight: 700, fontSize: 16, marginTop: 8}}>RTGS Transfer — KES 2,500,000</div>
        <div style={{fontSize: 12, color: 'var(--pm-ink-soft)', marginTop: 4}}>Exceeds single-approver limit of KES 1,000,000</div>
      </div>
      <div style={{background: 'var(--pm-surface-2)', padding: 16, borderRadius: 12, marginBottom: 20}}>
        <div style={{display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--pm-border)', fontSize: 13}}>
          <span style={{color: 'var(--pm-muted)'}}>Initiated by</span>
          <span style={{fontWeight: 600}}>Sarah Kimani (Ops Manager)</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--pm-border)', fontSize: 13}}>
          <span style={{color: 'var(--pm-muted)'}}>Time</span>
          <span style={{fontWeight: 600}}>6 minutes ago</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--pm-border)', fontSize: 13}}>
          <span style={{color: 'var(--pm-muted)'}}>Recipient</span>
          <span style={{fontWeight: 600}}>Acme Ltd · Stanbic 90012***34</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: 13}}>
          <span style={{color: 'var(--pm-muted)'}}>Approver limit</span>
          <span style={{fontWeight: 600}}>Your limit: KES 5,000,000</span>
        </div>
      </div>

      <div style={{textAlign: 'center'}}>
        <h4 style={{marginBottom: 8}}>Enter Your Approval PIN</h4>
        <p style={{color: 'var(--pm-muted)', fontSize: 13}}>6-digit code sent to your authenticator</p>
        <div className="pm-pin-display">
          {[0,1,2,3,4,5].map(i => (
            <div key={i} className={`pm-pin-dot ${pin.length > i ? 'filled' : ''}`} style={pin.length > i ? {background: 'var(--pm-purple)', borderColor: 'var(--pm-purple)'} : {}}>
              {pin[i] ? '●' : ''}
            </div>
          ))}
        </div>
        <div className="pm-keypad">
          {['1','2','3','4','5','6','7','8','9','','0','←'].map((k, i) => (
            <button key={i} className={`pm-key ${k === '' || k === '←' ? 'special' : ''}`} disabled={k === ''} onClick={() => {
              if (k === '←') setPin(pin.slice(0, -1));
              else if (pin.length < 6) {
                const np = pin + k;
                setPin(np);
                if (np.length === 6) {
                  setLoading(true);
                  setTimeout(() => {
                    setLoading(false);
                    showToast('Transfer approved and processing', 'success');
                    onClose();
                  }, 1200);
                }
              }
            }}>{k || ''}</button>
          ))}
        </div>
      </div>

      <div className="pm-modal-foot">
        <div className="left">Auto-reject if no approval in 30 min</div>
        <div className="right">
          <button className="pm-btn secondary" onClick={onClose}>Cancel</button>
          <button className="pm-btn danger">Reject</button>
          <button className="pm-btn primary" disabled={pin.length !== 6 || loading}>
            {loading ? <><div className="spinner" /> Processing…</> : <>Approve <Check size={14} /></>}
          </button>
        </div>
      </div>
    </ModalShell>
  );
};

// ============================================================
// MODAL 10: KRA eTIMS Hold Release
// ============================================================
const KRAReleaseModal: React.FC<ModalProps> = ({ onClose, showToast }) => (
  <ModalShell size="md" title="KRA eTIMS Hold — Tax Verification" subtitle="Release transactions pending tax invoice validation" onClose={onClose}>
    <div style={{padding: 16, background: 'var(--pm-info-soft)', borderRadius: 12, marginBottom: 16}}>
      <div style={{display: 'flex', gap: 10}}>
        <Info size={20} color="var(--pm-info)" />
        <div>
          <strong>12 B2C disbursements</strong> totaling <strong>KES 1,200,000</strong> are on hold pending eTIMS invoice verification.
        </div>
      </div>
    </div>
    <div style={{maxHeight: 240, overflow: 'auto'}}>
      <table className="pm-table">
        <thead><tr><th>Ref</th><th>Recipient</th><th>Amount</th><th>Status</th></tr></thead>
        <tbody>
          {Array.from({length: 6}).map((_, i) => (
            <tr key={i}>
              <td style={{fontFamily: 'monospace', fontSize: 12}}>PM26KE00{i+1}X</td>
              <td>Recipient {i+1}</td>
              <td style={{fontWeight: 700}}>KES {(100000 + i * 10000).toLocaleString()}</td>
              <td><span className="pm-status-pill pending"><span className="d" />eTIMS pending</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div style={{marginTop: 16}}>
      <label className="pm-form-label">Resolution</label>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10}}>
        {[
          { id: 'approve', label: 'Release all', desc: 'Override and release all 12 transactions' },
          { id: 'partial', label: 'Release verified', desc: 'Only release those with valid invoices (8/12)' },
          { id: 'hold', label: 'Continue hold', desc: 'Wait for eTIMS auto-verification (ETA 4h)' },
          { id: 'reject', label: 'Reject all', desc: 'Return funds to PayMo float' },
        ].map(opt => (
          <div key={opt.id} style={{padding: 12, border: '1px solid var(--pm-border)', borderRadius: 10, cursor: 'pointer', transition: 'all 0.2s'}} onClick={() => {
            if (opt.id === 'reject') { showToast('All transactions rejected', 'error'); onClose(); }
            else if (opt.id === 'approve') { showToast('All transactions released', 'success'); onClose(); }
            else showToast('Resolution applied', 'success');
          }}>
            <div style={{fontWeight: 700, fontSize: 13}}>{opt.label}</div>
            <div style={{fontSize: 11, color: 'var(--pm-muted)', marginTop: 4}}>{opt.desc}</div>
          </div>
        ))}
      </div>
    </div>
    <div className="pm-modal-foot">
      <div className="left">Audit trail will be logged</div>
      <div className="right">
        <button className="pm-btn secondary" onClick={onClose}>Cancel</button>
      </div>
    </div>
  </ModalShell>
);

// ============================================================
// MODAL 11: Manage Banks
// ============================================================
const ManageBanksModal: React.FC<ModalProps> = ({ onClose, onOpen }) => {
  const { banks: bk } = require('../data/mockData');
  return (
    <ModalShell size="lg" title="Manage Connected Banks" subtitle={`${bk.length} banks connected`} onClose={onClose}>
      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 16}}>
        <div className="pm-tabs" style={{marginBottom: 0}}>
          {['All', 'Active', 'Pending', 'Errors'].map((t, i) => (
            <button key={t} className={`pm-tab ${i === 0 ? 'active' : ''}`}>{t}</button>
          ))}
        </div>
        <button className="pm-btn primary" onClick={() => onOpen('addBank')}><Plus size={14} /> Connect new bank</button>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
        {bk.map((b: any) => (
          <div key={b.id} style={{padding: 16, background: 'var(--pm-surface-2)', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{width: 48, height: 48, borderRadius: 12, background: 'var(--pm-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 18}}>
              {b.name.substring(0, 2).toUpperCase()}
            </div>
            <div style={{flex: 1}}>
              <div style={{fontWeight: 700, fontSize: 15}}>{b.name}</div>
              <div style={{fontSize: 12, color: 'var(--pm-muted)'}}>{b.country} · {b.currency} Nostro</div>
            </div>
            <div style={{textAlign: 'right'}}>
              <div style={{fontFamily: 'var(--pm-font-display)', fontWeight: 700, fontSize: 16}}>{b.currency} {b.balance.toLocaleString()}</div>
              <span className={`pm-chip ${b.status === 'connected' ? 'accent' : 'warn'}`}>{b.status}</span>
            </div>
            <button className="pm-btn ghost" onClick={() => onOpen('bankDetail', b)}><Eye size={14} /></button>
            <button className="pm-btn ghost"><SettingsIcon size={14} /></button>
          </div>
        ))}
      </div>
    </ModalShell>
  );
};

// ============================================================
// MODAL 12: Add Bank
// ============================================================
const AddBankModal: React.FC<ModalProps> = ({ onClose, showToast }) => {
  const [step, setStep] = useState(0);
  return (
    <ModalShell size="md" title="Connect a New Bank" subtitle="OpenAPI · OAuth · Manual" onClose={onClose}>
      <StepsIndicator steps={['Select', 'Authenticate', 'Verify', 'Done']} current={step} />
      {step === 0 && (
        <div>
          <h4 style={{marginBottom: 12}}>Choose Connection Method</h4>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12}}>
            {[
              { icon: '🔗', title: 'Open Banking API', desc: 'Automatic via CBK Open Banking framework', tag: 'Recommended' },
              { icon: '🔐', title: 'OAuth Connect', desc: 'Secure redirect to bank login', tag: 'Most common' },
              { icon: '📄', title: 'Manual Upload', desc: 'Upload bank statement & credentials', tag: 'Fallback' },
              { icon: '🌐', title: 'SWIFT gpi Link', desc: 'For international nostro accounts', tag: 'Global' },
            ].map((m, i) => (
              <div key={i} onClick={() => setStep(1)} style={{padding: 20, border: '1px solid var(--pm-border)', borderRadius: 14, cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s'}} className="pm-hover-lift">
                <div style={{fontSize: 32}}>{m.icon}</div>
                <div style={{fontWeight: 700, fontSize: 14, marginTop: 8}}>{m.title}</div>
                <div style={{fontSize: 11, color: 'var(--pm-muted)', marginTop: 4}}>{m.desc}</div>
                <span className="pm-chip primary" style={{marginTop: 8}}>{m.tag}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {step === 1 && (
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: 60}}>🏦</div>
          <h4 style={{marginTop: 12}}>Select Your Bank</h4>
          <input className="pm-form-input" placeholder="Search banks…" style={{marginBottom: 16}} />
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10}}>
            {['KCB', 'Equity', 'Co-op', 'Stanbic', 'NCBA', 'DTB', 'ABSA', 'Citi', 'Standard Chartered'].map(b => (
              <div key={b} onClick={() => setStep(2)} style={{padding: 12, border: '1px solid var(--pm-border)', borderRadius: 10, cursor: 'pointer', fontWeight: 600, fontSize: 13}}>{b}</div>
            ))}
          </div>
        </div>
      )}
      {step === 2 && (
        <div style={{textAlign: 'center'}}>
          <div style={{padding: 20, background: 'var(--pm-accent-soft)', borderRadius: 14}}>
            <CheckCircle size={48} color="var(--pm-accent)" />
            <h4 style={{marginTop: 12}}>Bank Connected Successfully</h4>
            <p style={{color: 'var(--pm-ink-soft)', fontSize: 13}}>KCB Bank · KES Nostro Account</p>
          </div>
        </div>
      )}
      {step === 3 && (
        <div style={{textAlign: 'center'}}>
          <div style={{width: 80, height: 80, borderRadius: '50%', background: 'var(--pm-accent)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px'}}>
            <Check size={40} />
          </div>
          <h3 style={{fontSize: 22, fontWeight: 700}}>All Set!</h3>
          <p style={{color: 'var(--pm-ink-soft)'}}>Your bank is now connected and ready for transfers</p>
        </div>
      )}
      <div className="pm-modal-foot">
        <div className="left">Secure · Encrypted · CBK compliant</div>
        <div className="right">
          {step > 0 && step < 3 && <button className="pm-btn secondary" onClick={() => setStep(step - 1)}>Back</button>}
          {step < 3 && step > 0 && <button className="pm-btn primary" onClick={() => setStep(step + 1)}>Continue</button>}
          {step === 0 && <button className="pm-btn secondary" onClick={onClose}>Cancel</button>}
          {step === 3 && <button className="pm-btn primary" onClick={() => { showToast('Bank connected successfully', 'success'); onClose(); }}>Done</button>}
        </div>
      </div>
    </ModalShell>
  );
};

// ============================================================
// MODAL 13: Bank Detail
// ============================================================
const BankDetailModal: React.FC<ModalProps> = ({ payload, onClose, onOpen, showToast }) => {
  const b = payload || {};
  return (
    <ModalShell size="lg" title={`${b.name || 'KCB Bank'} Details`} subtitle={`${b.country || 'Kenya'} · ${b.currency || 'KES'} Nostro`} onClose={onClose}>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20}}>
        <div>
          <div style={{background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)', padding: 24, borderRadius: 14, color: 'white', marginBottom: 20}}>
            <div style={{fontSize: 12, opacity: 0.7, textTransform: 'uppercase', letterSpacing: 0.08}}>Current Balance</div>
            <div style={{fontFamily: 'var(--pm-font-display)', fontSize: 32, fontWeight: 700, marginTop: 4}}>{b.currency || 'KES'} {(b.balance || 125600000).toLocaleString()}</div>
            <div style={{fontSize: 12, opacity: 0.7, marginTop: 8}}>↑ 4.2% from last week</div>
            <div style={{display: 'flex', gap: 8, marginTop: 16}}>
              <button className="pm-btn primary" style={{background: 'rgba(255,255,255,0.15)', fontSize: 12}}>Fund account</button>
              <button className="pm-btn secondary" style={{background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', fontSize: 12}}>Withdraw</button>
            </div>
          </div>
          <h4 style={{marginBottom: 12}}>Account Information</h4>
          <div style={{background: 'var(--pm-surface-2)', padding: 16, borderRadius: 12}}>
            {[
              { l: 'Account number', v: '011234567890' },
              { l: 'Branch', v: 'Head Office, Nairobi' },
              { l: 'SWIFT code', v: 'KCBLKENX' },
              { l: 'Bank code', v: '07' },
              { l: 'Account type', v: 'Nostro Operating' },
              { l: 'Connected since', v: 'March 14, 2024' },
            ].map((f, i) => (
              <div key={i} style={{display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < 5 ? '1px solid var(--pm-border)' : 'none'}}>
                <span style={{color: 'var(--pm-muted)', fontSize: 12}}>{f.l}</span>
                <span style={{fontWeight: 600, fontSize: 13, fontFamily: f.l.includes('number') || f.l.includes('SWIFT') ? 'monospace' : 'inherit'}}>{f.v}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 style={{marginBottom: 12}}>Transaction Activity (7d)</h4>
          <div style={{background: 'var(--pm-surface-2)', padding: 16, borderRadius: 12, marginBottom: 16}}>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={[
                { d: 'Mon', v: 4200000 },
                { d: 'Tue', v: 3800000 },
                { d: 'Wed', v: 5100000 },
                { d: 'Thu', v: 4600000 },
                { d: 'Fri', v: 6200000 },
                { d: 'Sat', v: 2800000 },
                { d: 'Sun', v: 1900000 },
              ]}>
                <defs>
                  <linearGradient id="gb" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--pm-primary)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--pm-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="d" stroke="#9CA3AF" fontSize={10} />
                <YAxis stroke="#9CA3AF" fontSize={10} />
                <Tooltip contentStyle={{borderRadius: 10, fontSize: 12}} />
                <Area type="monotone" dataKey="v" stroke="var(--pm-primary)" fill="url(#gb)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <h4 style={{marginBottom: 12}}>Recent Activity</h4>
          <div style={{display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 200, overflow: 'auto'}}>
            {[
              { t: 'Credit', a: 'KES 4,200,000', d: '2h ago' },
              { t: 'Debit', a: 'KES 1,800,000', d: '5h ago' },
              { t: 'Credit', a: 'KES 2,100,000', d: '1d ago' },
              { t: 'Debit', a: 'KES 950,000', d: '1d ago' },
            ].map((a, i) => (
              <div key={i} style={{padding: 10, background: 'var(--pm-surface-2)', borderRadius: 8, display: 'flex', justifyContent: 'space-between', fontSize: 13}}>
                <div>
                  <div style={{fontWeight: 600, color: a.t === 'Credit' ? 'var(--pm-accent)' : 'var(--pm-danger)'}}>{a.t}</div>
                  <div style={{fontSize: 11, color: 'var(--pm-muted)'}}>{a.d}</div>
                </div>
                <div style={{fontWeight: 700}}>{a.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="pm-modal-foot">
        <div className="left">Last reconciled: 2h ago</div>
        <div className="right">
          <button className="pm-btn secondary"><Download size={14} /> Statement</button>
          <button className="pm-btn secondary" onClick={() => onOpen('reconMatch')}><Activity size={14} /> Reconcile</button>
          <button className="pm-btn primary" onClick={() => showToast('Bank details updated', 'success')}>Edit details</button>
        </div>
      </div>
    </ModalShell>
  );
};

// ============================================================
// MODAL 14: Replenishment Rules
// ============================================================
const ReplenishRulesModal: React.FC<ModalProps> = ({ onClose, showToast }) => {
  const [enabled, setEnabled] = useState(true);
  return (
    <ModalShell size="md" title="Auto-Replenishment Rules" subtitle="Automatically fund accounts when balance drops below threshold" onClose={onClose}>
      <div style={{padding: 16, background: enabled ? 'var(--pm-accent-soft)' : 'var(--pm-surface-2)', borderRadius: 12, marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div>
          <div style={{fontWeight: 700}}>Auto-replenishment</div>
          <div style={{fontSize: 12, color: 'var(--pm-ink-soft)'}}>{enabled ? 'Active · 3 rules configured' : 'Paused'}</div>
        </div>
        <label className="pm-switch"><input type="checkbox" checked={enabled} onChange={() => { setEnabled(!enabled); showToast(enabled ? 'Auto-replenishment paused' : 'Auto-replenishment enabled', enabled ? 'warn' : 'success'); }} /><span className="slider" /></label>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
        {[
          { currency: 'KES', account: 'Stanbic Nostro', threshold: '10,000,000', target: '25,000,000', source: 'KCB Nostro', frequency: 'Instant' },
          { currency: 'USD', account: 'StanChart NY', threshold: '500,000', target: '1,000,000', source: 'Correspondent wire', frequency: 'Hourly' },
          { currency: 'UGX', account: 'MTN Uganda Float', threshold: '1,000,000,000', target: '3,000,000,000', source: 'KES → UGX FX', frequency: 'Daily' },
        ].map((r, i) => (
          <div key={i} style={{padding: 16, background: 'var(--pm-surface-2)', borderRadius: 12, border: '1px solid var(--pm-border)'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 12}}>
              <div>
                <span className="pm-chip primary">{r.currency}</span>
                <strong style={{marginLeft: 8}}>{r.account}</strong>
              </div>
              <button className="pm-btn ghost" style={{padding: '4px 8px', fontSize: 12}}><Edit size={12} /></button>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, fontSize: 12}}>
              <div><div style={{color: 'var(--pm-muted)', fontSize: 10, textTransform: 'uppercase'}}>Threshold</div><div style={{fontWeight: 600}}>{r.currency} {r.threshold}</div></div>
              <div><div style={{color: 'var(--pm-muted)', fontSize: 10, textTransform: 'uppercase'}}>Target</div><div style={{fontWeight: 600}}>{r.currency} {r.target}</div></div>
              <div><div style={{color: 'var(--pm-muted)', fontSize: 10, textTransform: 'uppercase'}}>Frequency</div><div style={{fontWeight: 600}}>{r.frequency}</div></div>
            </div>
          </div>
        ))}
      </div>
      <button className="pm-btn primary" style={{marginTop: 16, width: '100%'}} onClick={() => showToast('New rule added', 'success')}><Plus size={14} /> Add new rule</button>
    </ModalShell>
  );
};

// ============================================================
// MODAL 15: FX Position
// ============================================================
const FXPositionModal: React.FC<ModalProps> = ({ onClose, onOpen }) => (
  <ModalShell size="lg" title="FX Exposure Dashboard" subtitle="Net exposure per currency pair" onClose={onClose}>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20}}>
      {[
        { pair: 'USD/KES', exposure: '+2.4M', risk: 'Low', color: 'var(--pm-accent)' },
        { pair: 'EUR/KES', exposure: '-840K', risk: 'Medium', color: 'var(--pm-warning)' },
        { pair: 'GBP/KES', exposure: '+420K', risk: 'Low', color: 'var(--pm-accent)' },
        { pair: 'USD/UGX', exposure: '-1.2M', risk: 'High', color: 'var(--pm-danger)' },
      ].map((p, i) => (
        <div key={i} style={{padding: 16, background: 'var(--pm-surface-2)', borderRadius: 12, borderLeft: `4px solid ${p.color}`}}>
          <div style={{fontSize: 11, color: 'var(--pm-muted)', textTransform: 'uppercase', fontWeight: 600}}>{p.pair}</div>
          <div style={{fontFamily: 'var(--pm-font-display)', fontSize: 22, fontWeight: 700, marginTop: 4, color: p.color}}>{p.exposure}</div>
          <span className={`pm-chip ${p.risk === 'Low' ? 'accent' : p.risk === 'Medium' ? 'warn' : 'danger'}`}>{p.risk} risk</span>
        </div>
      ))}
    </div>
    <h4 style={{marginBottom: 12}}>Hedging Recommendations</h4>
    <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
      {[
        { action: 'Sell USD 500,000 at 129.45', reason: 'Reduce USD long exposure', saving: 'KES 64,725' },
        { action: 'Buy EUR 200,000 at 140.82', reason: 'Hedge EUR short position', saving: 'KES 28,164' },
      ].map((h, i) => (
        <div key={i} style={{padding: 14, background: 'var(--pm-accent-soft)', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #86EFAC'}}>
          <div>
            <div style={{fontWeight: 700}}>{h.action}</div>
            <div style={{fontSize: 12, color: 'var(--pm-ink-soft)'}}>{h.reason}</div>
          </div>
          <div style={{textAlign: 'right'}}>
            <div style={{fontSize: 11, color: 'var(--pm-muted)'}}>Est. saving</div>
            <div style={{fontWeight: 700, color: 'var(--pm-accent)'}}>{h.saving}</div>
          </div>
          <button className="pm-btn success" style={{padding: '6px 14px', fontSize: 12}}>Execute</button>
        </div>
      ))}
    </div>
    <div className="pm-modal-foot">
      <div className="left">Updated 3s ago · Mid-market rates</div>
      <div className="right">
        <button className="pm-btn secondary" onClick={onClose}>Close</button>
        <button className="pm-btn primary" onClick={() => onOpen('fxExchange')}>Open FX trade</button>
      </div>
    </div>
  </ModalShell>
);

// ============================================================
// MODAL 16: Emergency Liquidity
// ============================================================
const EmergencyLiquidityModal: React.FC<ModalProps> = ({ onClose, showToast }) => {
  const [amount, setAmount] = useState('5000000');
  const [loading, setLoading] = useState(false);
  return (
    <ModalShell size="md" title="⚡ Emergency Liquidity Request" subtitle="Trigger nostro funding from partner bank" onClose={onClose}>
      <div style={{padding: 20, background: 'var(--pm-danger-soft)', borderRadius: 14, marginBottom: 20, border: '1px solid #FCA5A5'}}>
        <div style={{display: 'flex', gap: 12}}>
          <AlertTriangle size={24} color="var(--pm-danger)" />
          <div>
            <strong>Emergency procedure</strong>
            <div style={{fontSize: 12, color: 'var(--pm-ink-soft)', marginTop: 4}}>This will trigger an immediate wire transfer from your partner bank. Additional approval required for amounts over KES 10M.</div>
          </div>
        </div>
      </div>
      <div className="pm-form-grid">
        <div>
          <label className="pm-form-label">Amount (KES)</label>
          <input className="pm-form-input" value={amount} onChange={e => setAmount(e.target.value)} style={{fontSize: 20, fontFamily: 'var(--pm-font-display)', fontWeight: 700}} />
        </div>
        <div>
          <label className="pm-form-label">Target Account</label>
          <select className="pm-form-select" defaultValue="Stanbic Nostro">
            <option>Stanbic Nostro</option>
            <option>Co-op Nostro</option>
            <option>Safaricom Float</option>
          </select>
        </div>
      </div>
      <div style={{marginTop: 14}}>
        <label className="pm-form-label">Reason (required for audit)</label>
        <textarea className="pm-form-textarea" placeholder="e.g. High disbursement volume depleting float" />
      </div>
      <div style={{marginTop: 14, padding: 14, background: 'var(--pm-surface-2)', borderRadius: 12}}>
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 8}}>
          <span style={{color: 'var(--pm-muted)', fontSize: 12}}>Partner bank</span>
          <span style={{fontWeight: 600}}>KCB Head Office</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 8}}>
          <span style={{color: 'var(--pm-muted)', fontSize: 12}}>ETA</span>
          <span style={{fontWeight: 600, color: 'var(--pm-warning)'}}>15-30 minutes</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
          <span style={{color: 'var(--pm-muted)', fontSize: 12}}>Wire fee</span>
          <span style={{fontWeight: 600}}>KES 2,500</span>
        </div>
      </div>
      <div className="pm-modal-foot">
        <div className="left">Requires dual authorization</div>
        <div className="right">
          <button className="pm-btn secondary" onClick={onClose}>Cancel</button>
          <button className="pm-btn danger" onClick={() => {
            setLoading(true);
            setTimeout(() => { setLoading(false); showToast('Emergency liquidity request submitted', 'success'); onClose(); }, 1500);
          }}>
            {loading ? <><div className="spinner" /> Processing…</> : <>Trigger Emergency Funding</>}
          </button>
        </div>
      </div>
    </ModalShell>
  );
};

// ============================================================
// MODAL 17: Generate Report
// ============================================================
const GenerateReportModal: React.FC<ModalProps> = ({ onClose, showToast }) => {
  const [tab, setTab] = useState('templates');
  const [template, setTemplate] = useState('');
  return (
    <ModalShell size="lg" title="Generate Report" subtitle="Pre-configured templates or custom query" onClose={onClose}>
      <div className="pm-tabs">
        {['templates', 'custom', 'scheduled', 'history'].map(t => (
          <button key={t} className={`pm-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>
        ))}
      </div>
      {tab === 'templates' && (
        <div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12}}>
            {[
              { id: 'daily', icon: '📊', title: 'Daily Transaction Summary', desc: 'All transactions for the day with breakdown by rail and currency' },
              { id: 'compliance', icon: '🛡️', title: 'Weekly Compliance Report', desc: 'AML flags, sanctions hits, KRA holds' },
              { id: 'revenue', icon: '💰', title: 'Monthly Revenue Breakdown', desc: 'Fees, FX spreads, rail commissions' },
              { id: 'liquidity', icon: '💧', title: 'Liquidity Position', desc: 'All nostro and float balances with trends' },
              { id: 'rail', icon: '🌐', title: 'Rail Performance', desc: 'Success rates, latency, uptime per rail' },
              { id: 'recon', icon: '🔍', title: 'Reconciliation Summary', desc: 'Matched and unmatched items per bank' },
            ].map(t => (
              <div key={t.id} onClick={() => setTemplate(t.id)} style={{padding: 16, border: template === t.id ? '2px solid var(--pm-primary)' : '1px solid var(--pm-border)', borderRadius: 12, cursor: 'pointer', transition: 'all 0.2s'}}>
                <div style={{fontSize: 28}}>{t.icon}</div>
                <div style={{fontWeight: 700, fontSize: 14, marginTop: 8}}>{t.title}</div>
                <div style={{fontSize: 12, color: 'var(--pm-muted)', marginTop: 4}}>{t.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      {tab === 'custom' && (
        <div>
          <div className="pm-form-grid">
            <div>
              <label className="pm-form-label">Report Type</label>
              <select className="pm-form-select"><option>Transactions</option><option>Revenue</option><option>Customers</option></select>
            </div>
            <div>
              <label className="pm-form-label">Date Range</label>
              <input className="pm-form-input" type="date" />
            </div>
            <div>
              <label className="pm-form-label">Rail Filter</label>
              <select className="pm-form-select" multiple><option>All</option><option>M-Pesa</option><option>PesaLink</option></select>
            </div>
            <div>
              <label className="pm-form-label">Format</label>
              <select className="pm-form-select"><option>PDF</option><option>Excel</option><option>CSV</option><option>JSON</option></select>
            </div>
          </div>
        </div>
      )}
      {tab === 'scheduled' && (
        <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
          {[
            { name: 'Daily Summary', schedule: '06:00 EAT', recipients: 4 },
            { name: 'Weekly Compliance', schedule: 'Monday 08:00', recipients: 2 },
            { name: 'Monthly Revenue', schedule: '1st of month', recipients: 6 },
          ].map((s, i) => (
            <div key={i} style={{padding: 14, background: 'var(--pm-surface-2)', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div>
                <div style={{fontWeight: 600}}>{s.name}</div>
                <div style={{fontSize: 12, color: 'var(--pm-muted)'}}>{s.schedule} · {s.recipients} recipients</div>
              </div>
              <button className="pm-btn ghost"><Edit size={14} /></button>
            </div>
          ))}
        </div>
      )}
      {tab === 'history' && (
        <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
          {Array.from({length: 5}).map((_, i) => (
            <div key={i} style={{padding: 12, background: 'var(--pm-surface-2)', borderRadius: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div>
                <div style={{fontWeight: 600}}>Daily Transaction Summary</div>
                <div style={{fontSize: 12, color: 'var(--pm-muted)'}}>{i+1} day{i>0?'s':''} ago · PDF · 2.4MB</div>
              </div>
              <button className="pm-btn secondary" style={{padding: '6px 12px', fontSize: 12}}><Download size={12} /></button>
            </div>
          ))}
        </div>
      )}
      <div className="pm-modal-foot">
        <div className="left">{template && `Selected: ${template}`}</div>
        <div className="right">
          <button className="pm-btn secondary" onClick={onClose}>Cancel</button>
          <button className="pm-btn primary" onClick={() => { showToast('Report generated', 'success'); onClose(); }} disabled={!template && tab === 'templates'}>
            {tab === 'history' ? 'Download' : 'Generate Report'}
          </button>
        </div>
      </div>
    </ModalShell>
  );
};

// ============================================================
// MODAL 18: Schedule Recurring
// ============================================================
const ScheduleModal: React.FC<ModalProps> = ({ onClose, showToast }) => {
  const [step, setStep] = useState(0);
  return (
    <ModalShell size="md" title="Schedule Recurring Transfer" subtitle="Standing order setup" onClose={onClose}>
      <StepsIndicator steps={['Details', 'Schedule', 'Review']} current={step} />
      {step === 0 && (
        <div>
          <div className="pm-form-grid">
            <div><label className="pm-form-label">Recipient</label><input className="pm-form-input" placeholder="Name or account" /></div>
            <div><label className="pm-form-label">Amount</label><input className="pm-form-input" placeholder="0.00" /></div>
            <div><label className="pm-form-label">Currency</label><select className="pm-form-select"><option>KES</option><option>USD</option></select></div>
            <div><label className="pm-form-label">Rail</label><select className="pm-form-select"><option>PesaLink</option><option>M-Pesa</option><option>RTGS</option></select></div>
          </div>
          <div style={{marginTop: 14}}>
            <label className="pm-form-label">Reference / Memo</label>
            <input className="pm-form-input" placeholder="e.g. Monthly rent" />
          </div>
        </div>
      )}
      {step === 1 && (
        <div>
          <div className="pm-form-grid">
            <div><label className="pm-form-label">Frequency</label><select className="pm-form-select"><option>Weekly</option><option>Bi-weekly</option><option>Monthly</option><option>Quarterly</option><option>Yearly</option></select></div>
            <div><label className="pm-form-label">Start Date</label><input className="pm-form-input" type="date" /></div>
            <div><label className="pm-form-label">End Date</label><input className="pm-form-input" type="date" placeholder="Or number of payments" /></div>
            <div><label className="pm-form-label">Max Payments</label><input className="pm-form-input" placeholder="e.g. 12" /></div>
          </div>
          <div style={{marginTop: 14, padding: 14, background: 'var(--pm-info-soft)', borderRadius: 10, fontSize: 12, display: 'flex', gap: 10}}>
            <Info size={16} color="var(--pm-info)" />
            You'll receive a notification 24 hours before each payment is processed.
          </div>
        </div>
      )}
      {step === 2 && (
        <div style={{textAlign: 'center'}}>
          <div style={{padding: 24, background: 'var(--pm-accent-soft)', borderRadius: 14}}>
            <Calendar size={48} color="var(--pm-accent)" />
            <h4 style={{marginTop: 12}}>Recurring Transfer Scheduled</h4>
            <p style={{color: 'var(--pm-ink-soft)'}}>Monthly KES 75,000 · Starts Feb 1, 2026</p>
          </div>
        </div>
      )}
      <div className="pm-modal-foot">
        <div className="left">{step < 2 ? `Step ${step+1} of 3` : '✓ Complete'}</div>
        <div className="right">
          {step > 0 && <button className="pm-btn secondary" onClick={() => setStep(step-1)}>Back</button>}
          {step < 2 && <button className="pm-btn primary" onClick={() => setStep(step+1)}>Continue</button>}
          {step === 2 && <button className="pm-btn success" onClick={() => { showToast('Recurring transfer scheduled', 'success'); onClose(); }}>Done</button>}
        </div>
      </div>
    </ModalShell>
  );
};

// ============================================================
// MODAL 19: View Recurring
// ============================================================
const ViewRecurringModal: React.FC<ModalProps> = ({ onClose, showToast }) => (
  <ModalShell size="md" title="Recurring: Rent Payment" subtitle="$1,850 → Landlord · Due in 3 days" onClose={onClose}>
    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20}}>
      <div>
        <h4 style={{marginBottom: 12}}>Details</h4>
        <div style={{background: 'var(--pm-surface-2)', padding: 16, borderRadius: 12}}>
          {[
            { l: 'Amount', v: '$1,850.00' },
            { l: 'Recipient', v: 'John Landlord' },
            { l: 'Account', v: 'Chase ****4567' },
            { l: 'Frequency', v: 'Monthly' },
            { l: 'Next payment', v: 'Jan 27, 2026' },
            { l: 'Payments made', v: '11 of 12' },
            { l: 'Total paid', v: '$20,350.00' },
            { l: 'Created', v: 'Feb 1, 2025' },
          ].map((f, i) => (
            <div key={i} style={{display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < 7 ? '1px solid var(--pm-border)' : 'none'}}>
              <span style={{color: 'var(--pm-muted)', fontSize: 12}}>{f.l}</span>
              <span style={{fontWeight: 600}}>{f.v}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h4 style={{marginBottom: 12}}>Upcoming Payments</h4>
        <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
          {['Jan 27', 'Feb 27', 'Mar 27', 'Apr 27'].map((d, i) => (
            <div key={i} style={{padding: 12, background: 'var(--pm-surface-2)', borderRadius: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div>
                <div style={{fontWeight: 600}}>{d}, 2026</div>
                <div style={{fontSize: 11, color: 'var(--pm-muted)'}}>{i === 0 ? 'In 3 days' : `${(i+1)*30} days`}</div>
              </div>
              <span style={{fontWeight: 700}}>$1,850.00</span>
            </div>
          ))}
        </div>
        <h4 style={{margin: '20px 0 12px'}}>History</h4>
        <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
          {['Dec 27', 'Nov 27', 'Oct 27'].map((d, i) => (
            <div key={i} style={{padding: 10, background: 'var(--pm-surface-2)', borderRadius: 8, display: 'flex', justifyContent: 'space-between', fontSize: 13}}>
              <span>{d}, 2025</span>
              <span className="pm-chip accent">✓ Paid</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="pm-modal-foot">
      <div className="left">Auto-pay enabled</div>
      <div className="right">
        <button className="pm-btn ghost" onClick={() => showToast('Skipped this month', 'warn')}>Skip</button>
        <button className="pm-btn danger" onClick={() => showToast('Cancelled', 'error')}>Cancel recurring</button>
        <button className="pm-btn secondary" onClick={() => showToast('Edited', 'success')}><Edit size={14} /> Edit</button>
        <button className="pm-btn primary" onClick={() => showToast('Paid now', 'success')}>Pay now</button>
      </div>
    </div>
  </ModalShell>
);

// ============================================================
// MODAL 20: Notifications
// ============================================================
const NotificationsModal: React.FC<ModalProps> = ({ onClose, showToast }) => (
  <ModalShell size="md" title="Notifications" subtitle="12 unread" onClose={onClose}>
    <div style={{marginBottom: 16}}>
      <button className="pm-btn secondary" style={{padding: '6px 12px', fontSize: 12}} onClick={() => showToast('All marked as read', 'success')}>Mark all as read</button>
    </div>
    <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
      {[
        { icon: '💰', title: 'Large incoming transfer', desc: 'USD 4,500 received via SWIFT · 2 min ago', unread: true },
        { icon: '⚠️', title: 'AML flag raised', desc: 'Transaction PM26KE003D · 14 min ago', unread: true },
        { icon: '✅', title: 'Transfer completed', desc: 'KES 125,000 to Jane Muthoni · 32 min ago', unread: true },
        { icon: '🔔', title: 'Stanbic balance low', desc: 'KES 8.2M below KES 10M threshold · 1h ago', unread: true },
        { icon: '📊', title: 'Daily report ready', desc: 'Jan 23, 2026 · 2.4MB · PDF · 6h ago', unread: false },
        { icon: '🌐', title: 'PAPSS maintenance', desc: 'Scheduled Jan 26, 02:00-04:00 EAT · 1d ago', unread: false },
      ].map((n, i) => (
        <div key={i} style={{padding: 14, background: n.unread ? 'var(--pm-surface-2)' : 'white', borderRadius: 10, border: n.unread ? '1px solid var(--pm-border)' : '1px solid transparent', cursor: 'pointer', display: 'flex', gap: 12, alignItems: 'flex-start'}}>
          <div style={{fontSize: 24}}>{n.icon}</div>
          <div style={{flex: 1}}>
            <div style={{fontWeight: n.unread ? 700 : 500, fontSize: 13}}>{n.title}</div>
            <div style={{fontSize: 12, color: 'var(--pm-muted)', marginTop: 2}}>{n.desc}</div>
          </div>
          {n.unread && <div style={{width: 8, height: 8, borderRadius: '50%', background: 'var(--pm-primary)', flexShrink: 0}} />}
        </div>
      ))}
    </div>
    <button className="pm-btn-link" style={{marginTop: 16, width: '100%', justifyContent: 'center'}}>View all notifications →</button>
  </ModalShell>
);

// ============================================================
// MODAL 21: Profile
// ============================================================
const ProfileModal: React.FC<ModalProps> = ({ onClose, showToast }) => (
  <ModalShell size="md" title="Profile & Permissions" subtitle="j.mwangi@paymo.io" onClose={onClose}>
    <div style={{textAlign: 'center', padding: '20px 0'}}>
      <div style={{width: 80, height: 80, borderRadius: '50%', background: 'var(--pm-gradient-hero)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', fontWeight: 700, fontSize: 28}}>JM</div>
      <h3 style={{fontSize: 20, fontWeight: 700}}>Joseph Mwangi</h3>
      <div style={{color: 'var(--pm-muted)', fontSize: 13}}>Chief Operations Officer</div>
      <span className="pm-chip primary" style={{marginTop: 8}}>Admin · Level 2 Approver</span>
    </div>
    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 16}}>
      {[
        { icon: User, l: 'Full Name', v: 'Joseph Mwangi' },
        { icon: Mail, l: 'Email', v: 'j.mwangi@paymo.io' },
        { icon: Phone, l: 'Phone', v: '+254 722 341 XXX' },
        { icon: MapPin, l: 'Location', v: 'Nairobi, Kenya' },
      ].map((f, i) => (
        <div key={i} style={{padding: 12, background: 'var(--pm-surface-2)', borderRadius: 10}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--pm-muted)', marginBottom: 4}}><f.icon size={12} /> {f.l}</div>
          <div style={{fontWeight: 600, fontSize: 13}}>{f.v}</div>
        </div>
      ))}
    </div>
    <h4 style={{margin: '20px 0 12px'}}>Permissions</h4>
    <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
      {[
        { p: 'Approve transfers up to KES 5,000,000', granted: true },
        { p: 'Manage bank connections', granted: true },
        { p: 'Edit rail configurations', granted: true },
        { p: 'Access compliance dashboard', granted: true },
        { p: 'Export financial data', granted: true },
        { p: 'Manage team members', granted: false },
      ].map((p, i) => (
        <div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--pm-border)'}}>
          <span style={{fontSize: 13}}>{p.p}</span>
          <span className={`pm-chip ${p.granted ? 'accent' : 'warn'}`}>{p.granted ? 'Granted' : 'Denied'}</span>
        </div>
      ))}
    </div>
    <div className="pm-modal-foot">
      <div className="left">Last login: Today 09:14 EAT</div>
      <div className="right">
        <button className="pm-btn secondary" onClick={onClose}>Close</button>
        <button className="pm-btn primary" onClick={() => showToast('Profile updated', 'success')}>Edit profile</button>
      </div>
    </div>
  </ModalShell>
);

// ============================================================
// MODAL 22: Security / Help / Other small modals
// ============================================================
const HelpModal: React.FC<ModalProps> = ({ onClose }) => (
  <ModalShell size="md" title="Help & Documentation" subtitle="PayMo BaaS Command Center" onClose={onClose}>
    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12}}>
      {[
        { icon: '📖', title: 'Getting Started', desc: 'Learn the basics in 5 min' },
        { icon: '🎓', title: 'Video Tutorials', desc: '12 guided walkthroughs' },
        { icon: '📚', title: 'API Docs', desc: 'Full developer reference' },
        { icon: '💬', title: 'Live Chat', desc: 'Talk to support · 24/7' },
        { icon: '📞', title: 'Call Support', desc: '+254 20 794 8000' },
        { icon: '', title: 'Email Support', desc: 'support@paymo.io' },
        { icon: '🐛', title: 'Report a Bug', desc: 'Help us improve' },
        { icon: '💡', title: 'Feature Request', desc: 'Suggest improvements' },
      ].map((h, i) => (
        <div key={i} onClick={() => onClose()} style={{padding: 16, background: 'var(--pm-surface-2)', borderRadius: 12, cursor: 'pointer', transition: 'all 0.2s'}} className="pm-hover-lift">
          <div style={{fontSize: 28}}>{h.icon}</div>
          <div style={{fontWeight: 700, fontSize: 14, marginTop: 8}}>{h.title}</div>
          <div style={{fontSize: 12, color: 'var(--pm-muted)', marginTop: 4}}>{h.desc}</div>
        </div>
      ))}
    </div>
  </ModalShell>
);

const GenericSmallModal: React.FC<ModalProps> = ({ modalId, onClose, showToast, payload }) => {
  const titles: Record<string, string> = {
    volume: 'Volume Details',
    success: 'Success Rate Breakdown',
    settlement: 'Settlement Times',
    banks: 'Connected Banks',
    attentionList: 'All Attention Items',
    queueSettings: 'Queue Configuration',
    revenueReport: 'Revenue Report',
    csatDetails: 'CSAT Breakdown',
    feeComparison: 'Fee Comparison',
    timeSaved: 'Time Saved Analysis',
    apiStatus: 'API Status Dashboard',
    marginAnalysis: 'Margin Analysis',
    volumeDetail: 'Volume Detail',
    monthlyReport: 'Monthly Report',
    exportTicker: 'Export Ticker',
    baasGuide: 'BaaS Guide',
    reportDetail: 'Report Detail',
    disputeModal: 'Dispute Transaction',
    fundNostro: 'Fund Nostro Account',
    liqDetail: 'Liquidity Detail',
    exceptionDetail: 'Exception Details',
    slaDetail: 'SLA Detail',
    bulkErrors: 'Bulk Upload Errors',
    reconMatch: 'Reconciliation Match',
    requestMoney: 'Request Money',
    b2c: 'B2C Disbursement',
    messages: 'Messages',
  };
  const title = titles[modalId || ''] || 'Details';

  return (
    <ModalShell size="md" title={title} subtitle="Detailed view" onClose={onClose}>
      {modalId === 'exportTicker' && (
        <div>
          <div className="pm-form-grid">
            <div><label className="pm-form-label">Format</label><select className="pm-form-select"><option>CSV</option><option>Excel</option><option>JSON</option></select></div>
            <div><label className="pm-form-label">Rows</label><select className="pm-form-select"><option>100</option><option>500</option><option selected>1,000</option><option>10,000</option></select></div>
            <div><label className="pm-form-label">From</label><input className="pm-form-input" type="date" /></div>
            <div><label className="pm-form-label">To</label><input className="pm-form-input" type="date" /></div>
          </div>
          <button className="pm-btn primary" style={{marginTop: 16, width: '100%'}} onClick={() => { showToast('Export downloaded', 'success'); onClose(); }}><Download size={14} /> Download Export</button>
        </div>
      )}
      {modalId === 'fundNostro' && (
        <div>
          <div style={{padding: 20, background: 'var(--pm-danger-soft)', borderRadius: 12, marginBottom: 16}}>
            <strong>Stanbic Nostro below threshold</strong>
            <div style={{fontSize: 12, color: 'var(--pm-ink-soft)', marginTop: 4}}>Current: KES 8.2M · Threshold: KES 10M</div>
          </div>
          <label className="pm-form-label">Fund Amount (KES)</label>
          <input className="pm-form-input" defaultValue="25000000" style={{fontSize: 20, fontFamily: 'var(--pm-font-display)', fontWeight: 700}} />
          <label className="pm-form-label" style={{marginTop: 14}}>Source Account</label>
          <select className="pm-form-select"><option>KCB Nostro (KES 125.6M)</option><option>Equity Nostro (KES 89.4M)</option></select>
          <button className="pm-btn primary" style={{marginTop: 16, width: '100%'}} onClick={() => { showToast('Funding initiated', 'success'); onClose(); }}>Initiate Funding</button>
        </div>
      )}
      {modalId === 'requestMoney' && (
        <div>
          <input className="pm-form-input" placeholder="Enter customer email or phone" style={{marginBottom: 12}} />
          <input className="pm-form-input" placeholder="Amount" style={{marginBottom: 12}} />
          <input className="pm-form-input" placeholder="What's this for?" style={{marginBottom: 12}} />
          <button className="pm-btn primary" style={{width: '100%'}} onClick={() => { showToast('Payment request sent', 'success'); onClose(); }}>Send Request</button>
        </div>
      )}
      {modalId === 'b2c' && (
        <div>
          <input className="pm-form-input" placeholder="M-Pesa number" style={{marginBottom: 12}} />
          <input className="pm-form-input" placeholder="Amount (KES)" style={{marginBottom: 12}} />
          <input className="pm-form-input" placeholder="Recipient name" style={{marginBottom: 12}} />
          <button className="pm-btn success" style={{width: '100%'}} onClick={() => { showToast('B2C disbursement sent', 'success'); onClose(); }}>Send Money</button>
        </div>
      )}
      {modalId === 'disputeModal' && (
        <div>
          <div style={{padding: 14, background: 'var(--pm-warning-soft)', borderRadius: 10, marginBottom: 16, fontSize: 12}}>
            <strong>Disputing transaction {payload?.reference || 'PM26KE001A'}</strong>
          </div>
          <label className="pm-form-label">Reason</label>
          <select className="pm-form-select" style={{marginBottom: 12}}><option>Unauthorized transaction</option><option>Wrong amount</option><option>Wrong recipient</option><option>Not received</option></select>
          <label className="pm-form-label">Description</label>
          <textarea className="pm-form-textarea" />
          <button className="pm-btn danger" style={{width: '100%'}} onClick={() => { showToast('Dispute submitted', 'warn'); onClose(); }}>Submit Dispute</button>
        </div>
      )}
      {(modalId === 'exceptionDetail' || modalId === 'slaDetail' || modalId === 'bulkErrors' || modalId === 'reconMatch') && (
        <div>
          <div style={{padding: 14, background: 'var(--pm-surface-2)', borderRadius: 12, marginBottom: 16}}>
            <div style={{fontSize: 12, color: 'var(--pm-muted)'}}>Reference</div>
            <div style={{fontFamily: 'monospace', fontWeight: 700}}>PM26KE004E</div>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12}}>
            {[
              { l: 'Status', v: 'Requires action' },
              { l: 'Age', v: '1 hour' },
              { l: 'Amount', v: 'KES 25,000' },
              { l: 'Rail', v: 'M-Pesa' },
            ].map((f, i) => (
              <div key={i} style={{padding: 12, background: 'var(--pm-surface-2)', borderRadius: 10}}>
                <div style={{fontSize: 11, color: 'var(--pm-muted)'}}>{f.l}</div>
                <div style={{fontWeight: 600}}>{f.v}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop: 16, display: 'flex', gap: 8}}>
            <button className="pm-btn primary" style={{flex: 1}} onClick={() => { showToast('Action completed', 'success'); onClose(); }}>Resolve</button>
            <button className="pm-btn secondary">Escalate</button>
          </div>
        </div>
      )}
      {!['exportTicker', 'fundNostro', 'requestMoney', 'b2c', 'disputeModal', 'exceptionDetail', 'slaDetail', 'bulkErrors', 'reconMatch'].includes(modalId || '') && (
        <div className="pm-empty">
          <div className="emoji">📊</div>
          <div className="title">{title}</div>
          <div className="desc">Detailed view with full data and controls for {title.toLowerCase()}</div>
          <button className="pm-btn primary" style={{marginTop: 16}} onClick={() => { showToast('Action completed', 'success'); onClose(); }}>Continue</button>
        </div>
      )}
    </ModalShell>
  );
};

// ============================================================
// Modal Router
// ============================================================
export const ModalRouter: React.FC<ModalProps> = (props) => {
  const { modalId } = props;
  if (!modalId) return null;

  if (modalId === 'newTransfer') return <NewTransferModal {...props} />;
  if (modalId === 'mpesaSTK') return <MpesaModal {...props} />;
  if (modalId === 'bulkUpload') return <BulkUploadModal {...props} />;
  if (modalId === 'transactionDetail') return <TransactionDetailModal {...props} />;
  if (modalId === 'verifyIdentity') return <VerifyIdentityModal {...props} />;
  if (modalId === 'fxExchange') return <FXExchangeModal {...props} />;
  if (modalId === 'railConfig') return <RailConfigModal {...props} />;
  if (modalId === 'complianceReview') return <ComplianceModal {...props} />;
  if (modalId === 'approvalWorkflow') return <ApprovalModal {...props} />;
  if (modalId === 'kraRelease') return <KRAReleaseModal {...props} />;
  if (modalId === 'manageBanks') return <ManageBanksModal {...props} />;
  if (modalId === 'addBank') return <AddBankModal {...props} />;
  if (modalId === 'bankDetail') return <BankDetailModal {...props} />;
  if (modalId === 'replenishRules') return <ReplenishRulesModal {...props} />;
  if (modalId === 'fxPosition') return <FXPositionModal {...props} />;
  if (modalId === 'emergencyLiquidity') return <EmergencyLiquidityModal {...props} />;
  if (modalId === 'generateReport') return <GenerateReportModal {...props} />;
  if (modalId === 'schedule') return <ScheduleModal {...props} />;
  if (modalId === 'viewRecurring') return <ViewRecurringModal {...props} />;
  if (modalId === 'notifications') return <NotificationsModal {...props} />;
  if (modalId === 'profile') return <ProfileModal {...props} />;
  if (modalId === 'help') return <HelpModal {...props} />;
  return <GenericSmallModal {...props} />;
};
