import { useState } from 'react';
import DebtForm from './DebtForm';
import { formatCurrency } from '../utils/payoff';

export default function DebtCard({ debt, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);

  const progress = Math.min(100, ((debt.originalBalance || debt.balance) - debt.balance) /
    (debt.originalBalance || debt.balance) * 100);

  if (editing) {
    return (
      <div className="debt-card editing">
        <DebtForm
          initial={debt}
          onSave={(updates) => { onUpdate(debt.id, updates); setEditing(false); }}
          onCancel={() => setEditing(false)}
        />
      </div>
    );
  }

  return (
    <div className="debt-card">
      <div className="debt-card-header">
        <div>
          <h3 className="debt-name">{debt.name}</h3>
          <span className="debt-rate">{parseFloat(debt.rate).toFixed(2)}% APR</span>
        </div>
        <div className="debt-actions">
          <button className="btn-icon" onClick={() => setEditing(true)} title="Edit">✏️</button>
          <button className="btn-icon danger" onClick={() => onDelete(debt.id)} title="Delete">🗑️</button>
        </div>
      </div>
      <div className="debt-balance">{formatCurrency(debt.balance)}</div>
      <div className="debt-meta">
        <span>Min: {formatCurrency(debt.minPayment)}/mo</span>
      </div>
    </div>
  );
}
