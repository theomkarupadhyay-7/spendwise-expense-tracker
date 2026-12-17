import { categoryBreakdownData } from '../data/mockData';

const CATEGORY_COLORS = [
  'var(--color-primary-container)',
  'var(--color-primary-fixed-dim)',
  'var(--color-tertiary-container)',
  'var(--color-error)',
  'var(--color-secondary)',
  '#10b981',
];

const formatLabel = (category) =>
  category
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());

function SpendingByCategory({ expenses = [], isDataCleared = false }) {
  const hasUserExpenses = expenses.length > 0;

  let categories = [];
  let totalAmount = 0;

  if (hasUserExpenses) {
    const totalsByCategory = expenses.reduce((acc, expense) => {
      const key = expense.category || 'other';
      acc[key] = (acc[key] || 0) + Number(expense.amount || 0);
      return acc;
    }, {});

    totalAmount = Object.values(totalsByCategory).reduce((sum, val) => sum + val, 0);

    categories = Object.entries(totalsByCategory)
      .sort(([, a], [, b]) => b - a)
      .map(([category, value], index) => ({
        label: formatLabel(category),
        percentage: totalAmount > 0 ? Math.round((value / totalAmount) * 100) : 0,
        value: `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        color: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
      }));
  } else if (!isDataCleared) {
    totalAmount = 3240.5;
    categories = categoryBreakdownData;
  }

  const donutGradient = categories.reduce(
    (acc, cat) => {
      const start = acc.offset;
      const end = start + cat.percentage;
      return {
        offset: end,
        segments: [...acc.segments, `${cat.color} ${start}% ${end}%`],
      };
    },
    { offset: 0, segments: [] }
  ).segments;

  return (
    <div className="chart-card">
      <div className="card-header">
        <h3 className="card-title">Spending by Category</h3>
      </div>

      {categories.length > 0 ? (
        <div className="donut-content">
          {/* Responsive Donut Chart Visual */}
          <div className="donut-chart-wrapper">
            <div
              className="donut-ring-dynamic"
              style={{
                background: `conic-gradient(${donutGradient.join(', ')})`,
              }}
            >
              <div className="donut-inner-cutout" />
            </div>
            <div className="donut-center">
              <span className="donut-center-label">Total</span>
              <span className="donut-center-value">
                ₹{totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </span>
            </div>
          </div>

          {/* Category Legend */}
          <div className="category-legend">
            {categories.map((cat, idx) => (
              <div key={idx} className="legend-item">
                <div className="legend-info">
                  <span className="legend-dot" style={{ backgroundColor: cat.color }}></span>
                  <span className="legend-name">{cat.label}</span>
                </div>
                <div className="legend-values">
                  <span className="legend-amount">{cat.value}</span>
                  <span className="legend-percentage">{cat.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="category-empty-state">
          No category spending data yet. Add an expense to see the breakdown.
        </div>
      )}
    </div>
  );
}

export default SpendingByCategory;
