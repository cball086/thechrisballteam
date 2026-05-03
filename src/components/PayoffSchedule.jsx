import { useState } from 'react';
import { formatCurrency } from '../utils/payoff';

export default function PayoffSchedule({ schedule, debts }) {
  const [expanded, setExpanded] = useState(false);

  if (!schedule || !schedule.length) return null;

  // Find payoff months per debt
  const payoffMonths = {};
  debts.forEach((d) => {
    const month = schedule.find((row) => row.debts.find((rd) => rd.id === d.id && rd.balance === 0));
    if (month) payoffMonths[d.id] = month.month;
  });

  const shown = expanded ? schedule : schedule.filter((_, i) => i < 24);

  return (
    <div className="schedule-section">
      <h2>Payment Schedule</h2>

      {/* Per-debt payoff milestones */}
      <div className="milestone-list">
        {debts.map((d) => (
          <div key={d.id} className="milestone">
            <span className="milestone-name">{d.name}</span>
            <span className="milestone-month">
              {payoffMonths[d.id] ? `Month ${payoffMonths[d.id]}` : 'Not paid off'}
            </span>
          </div>
        ))}
      </div>

      {/* Month-by-month table */}
      <div className="schedule-table-wrap">
        <table className="schedule-table">
          <thead>
            <tr>
              <th>Month</th>
              {debts.map((d) => (
                <th key={d.id}>{d.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((row) => (
              <tr key={row.month} className={row.month % 12 === 0 ? 'year-row' : ''}>
                <td className="month-cell">
                  {row.month % 12 === 0 ? (
                    <strong>Year {row.month / 12}</strong>
                  ) : (
                    `Mo ${row.month}`
                  )}
                </td>
                {debts.map((d) => {
                  const rd = row.debts.find((x) => x.id === d.id);
                  return (
                    <td key={d.id} className={rd?.balance === 0 ? 'paid-off' : ''}>
                      {rd ? (rd.balance === 0 ? '✓ Paid off' : formatCurrency(rd.balance)) : '—'}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {schedule.length > 24 && (
        <button className="btn btn-ghost expand-btn" onClick={() => setExpanded((p) => !p)}>
          {expanded ? 'Show less' : `Show all ${schedule.length} months`}
        </button>
      )}
    </div>
  );
}
