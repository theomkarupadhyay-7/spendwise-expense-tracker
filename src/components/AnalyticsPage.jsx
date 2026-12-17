import SpendingByCategory from './SpendingByCategory';
import SpendingTrend from './SpendingTrend';

function AnalyticsPage({
  expenses = [],
  isTrendCleared = false,
  isRecentCleared = false,
  onResetTrendData,
}) {
  return (
    <main className="dashboard-canvas analytics-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Visual breakdown of your spending trends and categories.</p>
        </div>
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
    </main>
  );
}

export default AnalyticsPage;
