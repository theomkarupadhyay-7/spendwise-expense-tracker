const categoryColors = [
  'var(--color-primary-container)',
  'var(--color-primary-fixed-dim)',
  'var(--color-tertiary-container)',
  'var(--color-error)',
  'var(--color-secondary)',
];

const getMonthKey = (date) => date.slice(0, 7);

const toMonthKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

const formatAmount = (amount) => `₹${amount.toLocaleString('en-IN', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})}`;

function ExpensesPage({ expenses = [], searchTerm = '', setSearchTerm, onOpenAddModal }) {
  const now = new Date();
  const currentMonthDate = new Date(now.getFullYear(), now.getMonth(), 1);
  const previousMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);

  const currentMonthKey = toMonthKey(currentMonthDate);
  const currentMonthLabel = currentMonthDate.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  const currentMonthName = currentMonthDate.toLocaleString('en-US', { month: 'long' });

  const previousMonthKey = toMonthKey(previousMonthDate);
  const previousMonthLabel = previousMonthDate.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  const previousMonthName = previousMonthDate.toLocaleString('en-US', { month: 'long' });

  const normalizedQuery = searchTerm.trim().toLowerCase();
  const matchingExpenses = normalizedQuery
    ? expenses.filter((expense) => (
        (expense.description || '').toLowerCase().includes(normalizedQuery) ||
        (expense.category || '').toLowerCase().includes(normalizedQuery)
      ))
    : expenses;

  const getMonthExpenses = (monthKey) => matchingExpenses.filter((expense) => (
    getMonthKey(expense.date || '') === monthKey
  ));

  const currentMonthExpenses = getMonthExpenses(currentMonthKey);
  const previousMonthExpenses = getMonthExpenses(previousMonthKey);

  const currentMonthTotal = currentMonthExpenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0,
  );

  const categoryTotals = currentMonthExpenses.reduce((totals, expense) => {
    const category = expense.category || 'other';
    totals[category] = (totals[category] || 0) + Number(expense.amount || 0);
    return totals;
  }, {});

  const categories = Object.entries(categoryTotals)
    .sort(([, firstTotal], [, secondTotal]) => secondTotal - firstTotal)
    .map(([category, amount], index) => ({
      label: category.replace(/(^|_)([a-z])/g, (_, prefix, letter) => `${prefix ? ' ' : ''}${letter.toUpperCase()}`),
      amount,
      percentage: currentMonthTotal ? Math.round((amount / currentMonthTotal) * 100) : 0,
      color: categoryColors[index % categoryColors.length],
    }));

  const donutSegments = categories.reduce((acc, category) => {
    const start = acc.offset;
    const end = start + category.percentage;
    return {
      offset: end,
      segments: [...acc.segments, `${category.color} ${start}% ${end}%`],
    };
  }, { offset: 0, segments: [] }).segments;

  return (
    <main className="dashboard-canvas expenses-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Your Expenses</h1>
          <p className="page-subtitle">Review your spending month by month.</p>
        </div>
        <div className="analytics-header-actions">
          <div className="search-container">
            <span className="material-symbols-outlined search-icon">search</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(event) => setSearchTerm?.(event.target.value)}
            />
          </div>
          <button className="btn-add-expense page-add-expense" onClick={onOpenAddModal}>
            <span className="material-symbols-outlined">add</span>
            <span>Add Expense</span>
          </button>
        </div>
      </div>

      <section className="expense-month-section expense-month-current">
        <div className="month-heading">
          <div>
            <span className="month-kicker">Current month</span>
            <h2 className="month-title">{currentMonthLabel}</h2>
          </div>
          <span className="month-count">{currentMonthExpenses.length} transactions</span>
        </div>

        <div className="expense-summary-grid">
          <div className="expense-summary-card">
            <span className="summary-label">Total spending</span>
            <strong>{formatAmount(currentMonthTotal)}</strong>
            <span className="summary-note">{currentMonthName} total</span>
          </div>
          <div className="expense-summary-card">
            <span className="summary-label">Total transactions</span>
            <strong>{currentMonthExpenses.length}</strong>
            <span className="summary-note">Recorded this month</span>
          </div>
        </div>

        <div className="month-expenses-layout">
          <div className="month-expense-list">
            {currentMonthExpenses.length > 0 ? currentMonthExpenses.map((expense) => (
              <div className="expense-item" key={expense.id}>
                <div className="expense-icon-badge expense-icon-primary">
                  <span className="material-symbols-outlined">receipt_long</span>
                </div>
                <div className="expense-details">
                  <div className="expense-name">{expense.description || 'Expense'}</div>
                  <div className="expense-meta">
                    {expense.category || 'Other'} · {expense.date}
                  </div>
                </div>
                <div className="expense-amount">-{formatAmount(Number(expense.amount || 0))}</div>
              </div>
            )) : (
              <div className="month-empty-state">
                <span className="material-symbols-outlined">receipt_long</span>
                <strong>No {currentMonthName} expenses yet</strong>
                <span>Add an expense dated in {currentMonthName} to see it here.</span>
              </div>
            )}
          </div>

          <div className="expense-category-card">
            <div className="card-header">
              <h3 className="card-title">{currentMonthName} by category</h3>
            </div>
            {categories.length > 0 ? (
              <div className="donut-content">
                <div
                  className="donut-ring expense-donut-ring"
                  style={{ background: `conic-gradient(${donutSegments.join(', ')})` }}
                />
                <div className="donut-center">
                  <span className="donut-center-label">Total</span>
                  <span className="donut-center-value">{formatAmount(currentMonthTotal)}</span>
                </div>
                <div className="category-legend">
                  {categories.map((category) => (
                    <div className="legend-item" key={category.label}>
                      <div className="legend-info">
                        <span className="legend-dot" style={{ backgroundColor: category.color }} />
                        <span className="legend-name">{category.label}</span>
                      </div>
                      <span className="legend-percentage">{category.percentage}%</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="category-empty-state">Category data will appear after your first {currentMonthName} expense.</div>
            )}
          </div>
        </div>
      </section>

      <section className="expense-month-section expense-month-empty">
        <div className="month-heading">
          <div>
            <span className="month-kicker">Previous month</span>
            <h2 className="month-title">{previousMonthLabel}</h2>
          </div>
          <span className="month-count">{previousMonthExpenses.length} transactions</span>
        </div>
        {previousMonthExpenses.length > 0 ? (
          <div className="month-expenses-layout">
            <div className="month-expense-list">
              {previousMonthExpenses.map((expense) => (
                <div className="expense-item" key={expense.id}>
                  <div className="expense-icon-badge expense-icon-primary">
                    <span className="material-symbols-outlined">receipt_long</span>
                  </div>
                  <div className="expense-details">
                    <div className="expense-name">{expense.description || 'Expense'}</div>
                    <div className="expense-meta">
                      {expense.category || 'Other'} · {expense.date}
                    </div>
                  </div>
                  <div className="expense-amount">-{formatAmount(Number(expense.amount || 0))}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="month-empty-state month-empty-wide">
            <span className="material-symbols-outlined">calendar_month</span>
            <strong>No {previousMonthName} data</strong>
            <span>No expenses were recorded for this month.</span>
          </div>
        )}
      </section>
    </main>
  );
}

export default ExpensesPage;
