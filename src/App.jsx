import { useState, useMemo } from 'react';
import { useDebts } from './hooks/useDebts';
import { calculatePayoff } from './utils/payoff';
import DebtCard from './components/DebtCard';
import DebtForm from './components/DebtForm';
import StrategyPanel from './components/StrategyPanel';
import SummaryPanel from './components/SummaryPanel';
import PayoffSchedule from './components/PayoffSchedule';
import './App.css';

export default function App() {
  const { debts, settings, addDebt, updateDebt, deleteDebt, updateSettings } = useDebts();
  const [showForm, setShowForm] = useState(false);

  const { schedule, summary } = useMemo(
    () => calculatePayoff(debts, settings.strategy, settings.extraPayment),
    [debts, settings]
  );

  const { summary: baselineSummary } = useMemo(
    () =>
      settings.extraPayment > 0
        ? calculatePayoff(debts, settings.strategy, 0)
        : { summary: null },
    [debts, settings.strategy, settings.extraPayment]
  );

  const totalDebt = debts.reduce((s, d) => s + parseFloat(d.balance || 0), 0);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div>
            <h1>Debt Payoff Tracker</h1>
            <p className="header-sub">Take control of your debt, one payment at a time.</p>
          </div>
          {debts.length > 0 && (
            <div className="header-total">
              <span className="total-label">Total Debt</span>
              <span className="total-value">
                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(totalDebt)}
              </span>
            </div>
          )}
        </div>
      </header>

      <main className="app-main">
        <section className="section">
          <div className="section-header">
            <h2>Your Debts</h2>
            <button className="btn btn-primary" onClick={() => setShowForm((p) => !p)}>
              {showForm ? 'Cancel' : '+ Add Debt'}
            </button>
          </div>

          {showForm && (
            <DebtForm
              onSave={(debt) => {
                addDebt(debt);
                setShowForm(false);
              }}
              onCancel={() => setShowForm(false)}
            />
          )}

          {debts.length === 0 && !showForm && (
            <div className="empty-state">
              <p>No debts yet. Add your first debt to get started!</p>
            </div>
          )}

          <div className="debt-grid">
            {debts.map((d) => (
              <DebtCard key={d.id} debt={d} onUpdate={updateDebt} onDelete={deleteDebt} />
            ))}
          </div>
        </section>

        {debts.length > 0 && (
          <div className="two-col">
            <StrategyPanel settings={settings} onUpdate={updateSettings} noDebts={!debts.length} />
            <SummaryPanel
              summary={summary}
              baselineSummary={baselineSummary}
              strategy={settings.strategy}
            />
          </div>
        )}

        {debts.length > 0 && (
          <section className="section">
            <PayoffSchedule schedule={schedule} debts={debts} />
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>Calculations are estimates. Actual payoff times may vary based on your lender.</p>
      </footer>
    </div>
  );
}
