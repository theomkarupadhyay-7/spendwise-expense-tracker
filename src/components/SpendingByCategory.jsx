import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { categoryBreakdownData } from '../data/mockData';

ChartJS.register(ArcElement, Tooltip, Legend);

const CATEGORY_COLORS = [
  '#0052FF',
  '#60A5FA',
  '#3F4F65',
  '#EF4444',
  '#565E74',
  '#10B981',
];

const MOCK_CATEGORY_COLORS = ['#0052FF', '#60A5FA', '#57677E', '#94A3B8'];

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
        rawAmount: value,
        percentage: totalAmount > 0 ? Math.round((value / totalAmount) * 100) : 0,
        value: `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        color: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
      }));
  } else if (!isDataCleared) {
    totalAmount = 3240.5;
    categories = categoryBreakdownData.map((cat, index) => ({
      ...cat,
      rawAmount: Number(cat.value.replace(/[₹,]/g, '')) || 0,
      color: MOCK_CATEGORY_COLORS[index % MOCK_CATEGORY_COLORS.length],
    }));
  }

  const chartData = {
    labels: categories.map((cat) => cat.label),
    datasets: [
      {
        data: categories.map((cat) => cat.rawAmount),
        backgroundColor: categories.map((cat) => cat.color),
        borderWidth: 0,
        hoverOffset: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const cat = categories[context.dataIndex];
            return ` ${cat.label}: ${cat.value} (${cat.percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <div className="chart-card">
      <div className="card-header">
        <h3 className="card-title">Spending by Category</h3>
      </div>

      {categories.length > 0 ? (
        <div className="donut-content">
          <div className="donut-chart-wrapper chartjs-donut-wrapper">
            <Doughnut data={chartData} options={chartOptions} />
            <div className="donut-center">
              <span className="donut-center-label">Total</span>
              <span className="donut-center-value">
                ₹{totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </span>
            </div>
          </div>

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
