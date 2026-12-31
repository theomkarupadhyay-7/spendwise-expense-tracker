import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { monthlyTrendData } from '../data/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

function SpendingLineChart({ expenses = [], isDataCleared = false }) {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const currentMonthShort = now.toLocaleString('en-US', { month: 'short' });

  const currentMonthSpending = expenses.reduce((total, expense) => {
    const expenseDate = new Date(`${expense.date}T00:00:00`);
    const isCurrentMonth =
      expenseDate.getFullYear() === currentYear &&
      expenseDate.getMonth() === currentMonth;

    return isCurrentMonth ? total + Number(expense.amount || 0) : total;
  }, 0);

  const historicalPoints = monthlyTrendData.map((item, index) => {
    const monthsAgo = monthlyTrendData.length - index;
    const monthDate = new Date(currentYear, currentMonth - monthsAgo, 1);

    return {
      month: monthDate.toLocaleString('en-US', { month: 'short' }),
      amount: isDataCleared ? 0 : Number(((item.heightPercent / 85) * 3240.5).toFixed(2)),
    };
  });

  const pointsData = [
    ...historicalPoints,
    {
      month: currentMonthShort,
      amount: Number(currentMonthSpending.toFixed(2)),
    },
  ];

  const data = {
    labels: pointsData.map((point) => point.month),
    datasets: [
      {
        label: 'Monthly Spending',
        data: pointsData.map((point) => point.amount),
        borderColor: '#0052FF',
        backgroundColor: 'rgba(0, 82, 255, 0.14)',
        pointBackgroundColor: '#0052FF',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 3,
        tension: 0.35,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => ` ₹${Number(context.parsed.y || 0).toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#64748B',
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(148, 163, 184, 0.18)',
        },
        ticks: {
          color: '#64748B',
          callback: (value) => `₹${Number(value).toLocaleString('en-IN')}`,
        },
      },
    },
  };

  return (
    <div className="chart-card analytics-line-card">
      <div className="card-header">
        <h3 className="card-title">Spending Trajectory</h3>
        <span className="line-chart-caption">Last 8 months · Chart.js</span>
      </div>

      <div className="line-chart-body chartjs-line-wrapper">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}

export default SpendingLineChart;
