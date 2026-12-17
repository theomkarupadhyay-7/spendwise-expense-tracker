import { useEffect, useRef, useState } from 'react';
import { recentExpensesData } from '../data/mockData';

function RecentExpenses({ searchTerm = '', expenses = [], isDataCleared = false, onResetData }) {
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

  // Format newly added expenses to match the display structure
  const formattedNewExpenses = expenses.map((item) => ({
    id: item.id,
    title: item.description || 'Expense',
    category: item.category || 'General',
    date: item.date || 'Today',
    amount: `-₹${Number(item.amount || 0).toFixed(2)}`,
    icon: 'receipt_long',
    bgTint: 'var(--color-primary-fixed)',
    iconColor: 'var(--color-primary-container)',
  }));

  // Combine new user expenses with initial sample expenses unless cleared
  const combinedExpenses = isDataCleared
    ? formattedNewExpenses
    : [...formattedNewExpenses, ...recentExpensesData];

  // Filter expenses based on search term typed in header search input
  const filteredExpenses = combinedExpenses.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="recent-expenses-card">
      <div className="card-header flex-between">
        <h3 className="card-title">Recent Expenses</h3>
        <div className="card-header-actions">
          <button className="link-btn" type="button">View All</button>
          <div className="card-menu-wrapper" ref={menuRef}>
            <button
              type="button"
              className="icon-btn-sm"
              aria-label="Recent expenses options"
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
      </div>

      <div className="expenses-list">
        {filteredExpenses.length > 0 ? (
          filteredExpenses.map((expense) => (
            <div key={expense.id} className="expense-item">
              <div
                className="expense-icon-badge"
                style={{ backgroundColor: expense.bgTint, color: expense.iconColor }}
              >
                <span className="material-symbols-outlined">{expense.icon}</span>
              </div>

              <div className="expense-details">
                <div className="expense-name">{expense.title}</div>
                <div className="expense-meta">
                  {expense.category} • {expense.date}
                </div>
              </div>

              <div className="expense-amount">{expense.amount}</div>
            </div>
          ))
        ) : (
          <div className="no-expenses">No transactions found</div>
        )}
      </div>

      <div className="card-footer">
        <button className="btn-export-csv">
          <span className="material-symbols-outlined text-sm">download</span>
          <span>Export CSV</span>
        </button>
      </div>
    </div>
  );
}

export default RecentExpenses;
