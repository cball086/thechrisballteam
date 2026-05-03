import { formatCurrency, formatDate } from '../utils/payoff';

export default function SummaryPanel({ summary, baselineSummary, strategy }) {
  if (!summary) {
    return (
      <div className="summary-panel empty">
        <p>Add debts above to see your payoff plan.</p>
      </div>
    );
  }

  const interestSaved = baselineSummary
    ? baselineSummary.totalInterestPaid - summary.totalInterestPaid
    : null;
  const monthsSaved = baselineSummary ? baselineSummary.months - summary.months : null;

  return (
    <div className="summary-panel">
      <h2>Payoff Summary</h2>
      <div className="summary-grid">
        <div className="stat-card accent">
          <div className="stat-label">Debt-Free Date</div>
          <div className="stat-value">{formatDate(summary.months)}</div>
          <div className="stat-sub">
            {summary.years > 0 && `${summary.years}y `}{summary.remainingMonths}mo
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Interest</div>
          <div className="stat-value">{formatCurrency(summary.totalInterestPaid)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Paid</div>
          <div className="stat-value">{formatCurrency(summary.totalPaid)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Principal</div>
          <div className="stat-value">{formatCurrency(summary.totalPrincipal)}</div>
        </div>
      </div>

      {(interestSaved !== null && interestSaved > 0) && (
        <div className="savings-banner">
          Extra payments save you <strong>{formatCurrency(interestSaved)}</strong> in interest
          and <strong>{monthsSaved} month{monthsSaved !== 1 ? 's' : ''}</strong> of payments!
        </div>
      )}
    </div>
  );
}
