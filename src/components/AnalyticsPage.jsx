import SpendingByCategory from './SpendingByCategory';
import SpendingTrend from './SpendingTrend';
import SpendingLineChart from './SpendingLineChart';

function AnalyticsPage({
  expenses = [],
  isTrendCleared = false,
  isRecentCleared = false,
  onResetTrendData,
}) {
  const handleExportCsv = () => {
    const headers = ['Date', 'Description', 'Category', 'Payment Method', 'Amount'];
    const rows = expenses.map((expense) => [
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
        <button
          type="button"
          className="btn-export-csv analytics-export-btn"
          onClick={handleExportCsv}
        >
          <span className="material-symbols-outlined text-sm">download</span>
          <span>Export CSV</span>
        </button>
      </div>

      <div className="analytics-grid">
        <SpendingByCategory
          expenses={expenses}
          isDataCleared={isRecentCleared && isTrendCleared}
        />
        <SpendingTrend
          expenses={expenses}
          isDataCleared={isTrendCleared}
          onResetData={onResetTrendData}
        />
      </div>

      <SpendingLineChart
        expenses={expenses}
        isDataCleared={isTrendCleared}
      />
    </main>
  );
}

export default AnalyticsPage;
