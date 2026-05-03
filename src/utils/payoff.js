/**
 * Calculates monthly amortization schedule for all debts using a given strategy.
 *
 * @param {Array} debts - Array of debt objects
 * @param {string} strategy - 'avalanche' or 'snowball'
 * @param {number} extraPayment - Extra monthly dollars beyond minimums
 * @returns {{ schedule: Array, summary: Object }}
 */
export function calculatePayoff(debts, strategy, extraPayment = 0) {
  if (!debts.length) return { schedule: [], summary: null };

  // Deep clone debts with running balances
  let working = debts.map((d) => ({
    ...d,
    balance: parseFloat(d.balance),
    rate: parseFloat(d.rate) / 100 / 12, // monthly rate
    minPayment: parseFloat(d.minPayment),
  }));

  const schedule = [];
  let month = 0;
  let totalInterestPaid = 0;
  const MAX_MONTHS = 600; // 50-year safety cap

  while (working.some((d) => d.balance > 0) && month < MAX_MONTHS) {
    month++;

    // Accrue interest on each debt
    working = working.map((d) => {
      if (d.balance <= 0) return d;
      const interest = d.balance * d.rate;
      totalInterestPaid += interest;
      return { ...d, balance: d.balance + interest, interestThisMonth: interest };
    });

    // Sort by strategy to determine extra payment priority
    const active = working.filter((d) => d.balance > 0);
    const prioritized = [...active].sort((a, b) => {
      if (strategy === 'avalanche') return b.rate - a.rate;
      return a.balance - b.balance;
    });

    // Apply minimum payments
    working = working.map((d) => {
      if (d.balance <= 0) return d;
      const payment = Math.min(d.minPayment, d.balance);
      return { ...d, balance: d.balance - payment, paidThisMonth: payment };
    });

    // Apply extra payment to highest-priority active debt
    let remaining = extraPayment;
    for (const priority of prioritized) {
      if (remaining <= 0) break;
      working = working.map((d) => {
        if (d.id !== priority.id || d.balance <= 0) return d;
        const extra = Math.min(remaining, d.balance);
        remaining -= extra;
        return { ...d, balance: d.balance - extra, paidThisMonth: (d.paidThisMonth || 0) + extra };
      });
    }

    // Also cascade freed minimums: if a debt was paid off this month,
    // its freed minimum rolls into the next priority debt
    let freed = 0;
    working = working.map((d) => {
      if (d.balance > 0 || d.balance < 0) return d;
      freed += d.minPayment;
      return { ...d, balance: 0 };
    });
    // Apply freed payments to next priority
    if (freed > 0) {
      let remainingFreed = freed;
      for (const priority of prioritized) {
        if (remainingFreed <= 0) break;
        working = working.map((d) => {
          if (d.id !== priority.id || d.balance <= 0) return d;
          const extra = Math.min(remainingFreed, d.balance);
          remainingFreed -= extra;
          return { ...d, balance: d.balance - extra };
        });
      }
    }

    // Clamp negatives to 0
    working = working.map((d) => ({ ...d, balance: Math.max(0, d.balance) }));

    schedule.push({
      month,
      debts: working.map((d) => ({
        id: d.id,
        name: d.name,
        balance: d.balance,
        interestThisMonth: d.interestThisMonth || 0,
        paidThisMonth: d.paidThisMonth || 0,
      })),
    });
  }

  const totalPrincipal = debts.reduce((s, d) => s + parseFloat(d.balance), 0);

  return {
    schedule,
    summary: {
      months: month,
      years: Math.floor(month / 12),
      remainingMonths: month % 12,
      totalInterestPaid,
      totalPaid: totalPrincipal + totalInterestPaid,
      totalPrincipal,
    },
  };
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

export function formatDate(monthsFromNow) {
  const date = new Date();
  date.setMonth(date.getMonth() + monthsFromNow);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}
