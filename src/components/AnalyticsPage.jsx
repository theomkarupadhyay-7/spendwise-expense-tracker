import SpendingByCategory from './SpendingByCategory';
import SpendingTrend from './SpendingTrend';
import SpendingLineChart from './SpendingLineChart';

function AnalyticsPage({
  expenses = [],
  searchTerm = '',
  setSearchTerm,
  isTrendCleared = false,
  isRecentCleared = false,
  onResetTrendData,
}) {
  const normalizedQuery = searchTerm.trim().toLowerCase();
  const filteredExpenses = normalizedQuery
    ? expenses.filter((expense) =>
        (expense.description || '').toLowerCase().includes(normalizedQuery) ||
        (expense.category || '').toLowerCase().includes(normalizedQuery)
      )
    : expenses;

  const handleExportCsv = () => {
    const headers = ['Date', 'Description', 'Category', 'Payment Method', 'Amount'];
    const rows = filteredExpenses.map((expense) => [
      expense.date || '',
      expense.description || '',
      expense.category || '',
      expense.paymentMethod || '',
      Number(expense.amount || 0).toFixed(2),
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'spendwise-expenses.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="dashboard-canvas analytics-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Visual breakdown of your spending trends and categories.</p>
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
          <button
            type="button"
            className="btn-export-csv analytics-export-btn"
            onClick={handleExportCsv}
          >
            <span className="material-symbols-outlined text-sm">download</span>
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      <div className="analytics-grid">
        <SpendingByCategory
          expenses={filteredExpenses}
          isDataCleared={isRecentCleared && isTrendCleared}
        />
        <SpendingTrend
          expenses={filteredExpenses}
          isDataCleared={isTrendCleared}
          onResetData={onResetTrendData}
        />
      </div>

      <SpendingLineChart
        expenses={filteredExpenses}
        isDataCleared={isTrendCleared}
      />
    </main>
  );
}

export default AnalyticsPage;
