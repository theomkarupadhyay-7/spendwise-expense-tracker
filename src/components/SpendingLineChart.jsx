import { useState } from 'react';
import { monthlyTrendData } from '../data/mockData';

function SpendingLineChart({ expenses = [], isDataCleared = false }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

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

  const currentMonthHeight = currentMonthSpending > 0
    ? Math.min((currentMonthSpending / 3240.5) * 85, 100)
    : 0;

  const historicalPoints = monthlyTrendData.map((item, index) => {
    const monthsAgo = monthlyTrendData.length - index;
    const monthDate = new Date(currentYear, currentMonth - monthsAgo, 1);
    const percent = isDataCleared ? 0 : item.heightPercent;

    return {
      month: monthDate.toLocaleString('en-US', { month: 'short' }),
      percent,
      amount: isDataCleared ? 0 : (item.heightPercent / 85) * 3240.5,
      isCurrentMonth: false,
    };
  });

  const pointsData = [
    ...historicalPoints,
    {
      month: currentMonthShort,
      percent: currentMonthHeight,
      amount: currentMonthSpending,
      isCurrentMonth: true,
    },
  ];

  const width = 680;
  const height = 220;
  const padX = 36;
  const padTop = 26;
  const padBottom = 34;
  const plotWidth = width - padX * 2;
  const plotHeight = height - padTop - padBottom;

  const coordinates = pointsData.map((point, index) => {
    const x = padX + (index / (pointsData.length - 1)) * plotWidth;
    const y = padTop + plotHeight - (point.percent / 100) * plotHeight;
    return { ...point, x, y };
  });

  const linePath = coordinates
    .map((pt, index) => `${index === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${coordinates[coordinates.length - 1].x.toFixed(1)} ${(padTop + plotHeight).toFixed(1)} L ${coordinates[0].x.toFixed(1)} ${(padTop + plotHeight).toFixed(1)} Z`;

  const gridLevels = [0, 25, 50, 75, 100];

  return (
    <div className="chart-card analytics-line-card">
      <div className="card-header">
        <h3 className="card-title">Spending Trajectory</h3>
        <span className="line-chart-caption">Last 8 months</span>
      </div>

      <div className="line-chart-body">
        <svg
          className="line-chart-svg"
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="8-month spending line graph"
        >
          <defs>
            <linearGradient id="spendwiseLineFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-primary-container)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--color-primary-container)" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {gridLevels.map((level) => {
            const y = padTop + plotHeight - (level / 100) * plotHeight;
            return (
              <line
                key={level}
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                className="line-chart-grid"
              />
            );
          })}

          <path d={areaPath} fill="url(#spendwiseLineFill)" />
          <path d={linePath} className="line-chart-path" fill="none" />

          {coordinates.map((pt, index) => {
            const isActive = hoveredIndex === index || (hoveredIndex === null && pt.isCurrentMonth && pt.amount > 0);
            return (
              <g
                key={pt.month}
                className="line-chart-point-group"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 6 : 4}
                  className={`line-chart-dot ${isActive ? 'active' : ''}`}
                />
                {isActive && (
                  <g transform={`translate(${pt.x}, ${Math.max(pt.y - 16, 16)})`}>
                    <rect
                      x="-44"
                      y="-14"
                      width="88"
                      height="22"
                      rx="6"
                      className="line-chart-tooltip-bg"
                    />
                    <text
                      x="0"
                      y="1"
                      textAnchor="middle"
                      className="line-chart-tooltip-text"
                    >
                      ₹{pt.amount.toFixed(0)}
                    </text>
                  </g>
                )}
                <text
                  x={pt.x}
                  y={height - 10}
                  textAnchor="middle"
                  className="line-chart-label"
                >
                  {pt.month}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export default SpendingLineChart;
