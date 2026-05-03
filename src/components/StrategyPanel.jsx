import { formatCurrency } from '../utils/payoff';

export default function StrategyPanel({ settings, onUpdate, noDebts }) {
  return (
    <div className="strategy-panel">
      <h2>Payoff Strategy</h2>

      <div className="strategy-cards">
        <button
          className={`strategy-card ${settings.strategy === 'avalanche' ? 'active' : ''}`}
          onClick={() => onUpdate({ strategy: 'avalanche' })}
        >
          <span className="strategy-icon">🏔️</span>
          <strong>Avalanche</strong>
          <p>Pay off highest interest rate first. Saves the most money.</p>
        </button>
        <button
          className={`strategy-card ${settings.strategy === 'snowball' ? 'active' : ''}`}
          onClick={() => onUpdate({ strategy: 'snowball' })}
        >
          <span className="strategy-icon">⛄</span>
          <strong>Snowball</strong>
          <p>Pay off smallest balance first. Builds momentum faster.</p>
        </button>
      </div>

      <div className="extra-payment">
        <label>Extra Monthly Payment</label>
        <div className="input-prefix">
          <span>$</span>
          <input
            type="number"
            min="0"
            step="10"
            value={settings.extraPayment}
            onChange={(e) => onUpdate({ extraPayment: Math.max(0, +e.target.value) })}
            disabled={noDebts}
          />
        </div>
        <p className="hint">Applied to your priority debt each month on top of minimums.</p>
      </div>
    </div>
  );
}
