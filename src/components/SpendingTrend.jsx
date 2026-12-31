import { useEffect, useRef, useState } from 'react';
import { monthlyTrendData } from '../data/mockData';

function SpendingTrend({ expenses = [], isDataCleared = false, onResetData }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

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

  const historicalMonths = monthlyTrendData.map((item, index) => {
    const monthsAgo = monthlyTrendData.length - index;
    const monthDate = new Date(currentYear, currentMonth - monthsAgo, 1);

    return {
      ...item,
      heightPercent: isDataCleared ? 0 : item.heightPercent,
      isActive: isDataCleared ? false : item.isActive,
      month: monthDate.toLocaleString('en-US', { month: 'short' }),
      barColor: monthDate.getMonth() % 2 === 1 ? '#80aad3' : '#97babc',
      isCurrentMonth: false,
    };
  });

  const chartData = [
    ...historicalMonths,
    {
      month: currentMonthShort,
      heightPercent: currentMonthHeight,
      isActive: currentMonthSpending > 0,
      barColor: currentMonth % 2 === 1 ? '#80aad3' : '#97babc',
      isCurrentMonth: true,
    },
  ];

  return (
    <div className="chart-card">
      <div className="card-header">
        <h3 className="card-title">Monthly Spending Trend</h3>
        <div className="card-menu-wrapper" ref={menuRef}>
          <button
            type="button"
            className="icon-btn-sm"
            aria-label="Monthly spending trend options"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="material-symbols-outlined">more_vert</span>
          </button>
          {isMenuOpen && (
            <div className="card-dropdown-menu" role="menu">
              <button
                type="button"
                role="menuitem"
                className="card-dropdown-item danger"
                onClick={() => {
                  setIsMenuOpen(false);
                  onResetData?.();
                }}
              >
                <span className="material-symbols-outlined">restart_alt</span>
                <span>Reset Data</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="chart-content">
        <div className="bar-chart-container">
          {chartData.map((item, index) => (
            <div key={index} className="bar-column">
              <div className="bar-wrapper">
                <div
                  className={`bar-fill ${item.isActive ? 'bar-active' : ''}`}
                  style={{
                    height: `${item.heightPercent}%`,
                    backgroundColor: item.barColor,
                    opacity: item.isActive ? 1 : 0.65,
                  }}
                >
                  {item.isActive && (
                    <div className="bar-tooltip">
                      {item.month} · ₹{item.isCurrentMonth ? currentMonthSpending.toFixed(2) : '3,240.50'}
                    </div>
                  )}
                </div>
              </div>
              <span className="bar-label">{item.month}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SpendingTrend;
