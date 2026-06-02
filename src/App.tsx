import { useState, useEffect, useCallback } from 'react';
import './styles/master.css';
import { Sidebar, Header } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { ModalRouter } from './components/Modals';

type Toast = { id: number; msg: string; type: 'success' | 'error' | 'warn' };

function App() {
  const [activeNav, setActiveNav] = useState('transfers');
  const [modalId, setModalId] = useState<string | null>(null);
  const [modalPayload, setModalPayload] = useState<any>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [_searchQuery, setSearchQuery] = useState('');

  const openModal = useCallback((id: string, payload?: any) => {
    setModalId(id);
    setModalPayload(payload);
  }, []);

  const closeModal = useCallback(() => {
    setModalId(null);
    setModalPayload(null);
  }, []);

  const showToast = useCallback((msg: string, type: 'success' | 'error' | 'warn' = 'success') => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }, []);

  // Keyboard shortcut: Escape to close modal
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modalId) closeModal();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [modalId, closeModal]);

  const {
    KPICards, LiveTicker, AttentionPanel, QuickActions, RailStatusGrid,
    LiquidityPanel, PendingQueue, YourBanks, ChartsSection, TransactionsTable,
    BottomStats, FXWidget, RevenueSection, NewToBaaS, ReportsWidget, CSATWidget, CostPerTxWidget,
  } = Dashboard;

  return (
    <div className="pm-app">
      <Sidebar activeNav={activeNav} onNavChange={setActiveNav} />

      <div className="pm-main">
        <Header
          activeNav={activeNav}
          onNavChange={setActiveNav}
          onSearch={setSearchQuery}
          onOpenNotifs={() => openModal('notifications')}
          onOpenMessages={() => showToast('No new messages', 'success')}
          onOpenProfile={() => openModal('profile')}
          onOpenHelp={() => openModal('help')}
          notifCount={7}
          msgCount={3}
        />

        <main className="pm-content">
          {/* KPI Cards */}
          <KPICards onOpenModal={openModal} />

          {/* Live Ticker */}
          <LiveTicker onOpenModal={openModal} />

          {/* Attention + Quick Actions */}
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 20}}>
            <AttentionPanel onOpenModal={openModal} />
            <QuickActions onOpenModal={openModal} />
          </div>

          {/* Payment Rail Grid */}
          <RailStatusGrid onOpenModal={openModal} />

          {/* Liquidity + Pending Queue */}
          <div style={{display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 20}}>
            <LiquidityPanel onOpenModal={openModal} />
            <PendingQueue onOpenModal={openModal} />
          </div>

          {/* Charts */}
          <ChartsSection onOpenModal={openModal} />

          {/* Your Banks */}
          <YourBanks onOpenModal={openModal} />

          {/* Transactions Table */}
          <TransactionsTable onOpenModal={openModal} />

          {/* FX + Revenue */}
          <div style={{display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20}}>
            <FXWidget onOpenModal={openModal} />
            <RevenueSection onOpenModal={openModal} />
          </div>

          {/* New to BaaS + Reports + CSAT + Cost */}
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 16}}>
            <NewToBaaS onOpenModal={openModal} />
            <ReportsWidget onOpenModal={openModal} />
            <CSATWidget onOpenModal={openModal} />
            <CostPerTxWidget onOpenModal={openModal} />
          </div>

          {/* Bottom Stats */}
          <BottomStats onOpenModal={openModal} />
        </main>
      </div>

      {/* Modal Router */}
      <ModalRouter
        modalId={modalId}
        payload={modalPayload}
        onClose={closeModal}
        onOpen={openModal}
        showToast={showToast}
      />

      {/* Toast container - limited use */}
      <div className="pm-toast-wrap">
        {toasts.map(t => (
          <div key={t.id} className={`pm-toast ${t.type}`}>
            <div className="icon">
              {t.type === 'success' && '✅'}
              {t.type === 'error' && '❌'}
              {t.type === 'warn' && '⚠️'}
            </div>
            <div style={{flex: 1, fontSize: 13}}>{t.msg}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
