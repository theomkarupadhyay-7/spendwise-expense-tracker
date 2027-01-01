import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MetricCard from './components/MetricCard';
import SpendingTrend from './components/SpendingTrend';
import RecentExpenses from './components/RecentExpenses';
import AddExpenseModal from './components/AddExpenseModal';
import AddBalanceModal from './components/AddBalanceModal';
import ExpensesPage from './components/ExpensesPage';
import SettingsPage from './components/SettingsPage';
import InvestmentPage from './components/InvestmentPage';
import AnalyticsPage from './components/AnalyticsPage';
import CreditDebitPage from './components/CreditDebitPage';
import ProfilePage from './components/ProfilePage';
import PremiumModal from './components/PremiumModal';
import { metricsData } from './data/mockData';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import './App.css';

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('spendwise-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isBalanceModalOpen, setIsBalanceModalOpen] = useState(false);
  const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showLoggedOut, setShowLoggedOut] = useState(false);
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem('spendwise-expenses');

    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });
  const [baseBalance, setBaseBalance] = useState(() => {
    const savedBalance = localStorage.getItem('spendwise-balance');
    const parsedBalance = savedBalance !== null ? Number(savedBalance) : NaN;

    return Number.isFinite(parsedBalance) ? parsedBalance : 12450.00;
  });
  const [isRecentCleared, setIsRecentCleared] = useState(() => (
    localStorage.getItem('spendwise-recent-cleared') === 'true'
  ));
  const [isTrendCleared, setIsTrendCleared] = useState(() => (
    localStorage.getItem('spendwise-trend-cleared') === 'true'
  ));

  useEffect(() => {
    localStorage.setItem(
      'spendwise-expenses',
      JSON.stringify(expenses)
    );
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('spendwise-balance', String(baseBalance));
  }, [baseBalance]);

  useEffect(() => {
    localStorage.setItem('spendwise-recent-cleared', String(isRecentCleared));
  }, [isRecentCleared]);

  useEffect(() => {
    localStorage.setItem('spendwise-trend-cleared', String(isTrendCleared));
  }, [isTrendCleared]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('spendwise-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleToggleTheme = (event) => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || prefersReducedMotion) {
      setTheme(nextTheme);
      return;
    }

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    if (event?.clientX || event?.clientY) {
      x = event.clientX;
      y = event.clientY;
    } else if (event?.currentTarget) {
      const rect = event.currentTarget.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      document.documentElement.dataset.theme = nextTheme;
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 500,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });
  };

  const handleSignOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setShowLoggedOut(true);
    setTimeout(() => {
      setShowLoggedOut(false);
    }, 1400);
  };

  const handleAddExpense = (newExpense) => {
    setExpenses((previousExpenses) => [
      ...previousExpenses,
      {
        ...newExpense,
        id: Date.now(),
      },
    ]);

    setIsAddModalOpen(false);
  };
  const addedExpensesTotal = expenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  );
  const totalSpent = 0.00 + addedExpensesTotal;
  const currentBalance = baseBalance - addedExpensesTotal;

  const handleSaveBalance = ({ mode, amount }) => {
    if (mode === 'set') {
      setBaseBalance(amount + addedExpensesTotal);
    } else {
      setBaseBalance((previousBalance) => previousBalance + amount);
    }

    setIsBalanceModalOpen(false);
  };

  const handleResetAll = () => {
    setExpenses([]);
    setBaseBalance(0.00);
    setSearchTerm('');
    setIsRecentCleared(true);
    setIsTrendCleared(true);
    localStorage.removeItem('spendwise-expenses');
    localStorage.removeItem('spendwise-balance');
  };

  const handleResetRecentData = () => {
    setIsRecentCleared(true);
    setExpenses([]);
    localStorage.removeItem('spendwise-expenses');
  };

  const handleResetTrendData = () => {
    setIsTrendCleared(true);
    setExpenses([]);
    localStorage.removeItem('spendwise-expenses');
  };

  const transactionCount = expenses.length;

  const dynamicMetrics = metricsData.map((metric) => {
    if (metric.id === 'spending') {
      return { ...metric, value: `₹${totalSpent.toFixed(2)}` };
    }
    if (metric.id === 'transactions') {
      return { ...metric, value: String(transactionCount) };
    }
    if (metric.id === 'balance') {
      return {
        ...metric,
        value: `₹${currentBalance.toFixed(2)}`,
      };
    }

    return metric;
  });

  console.log('Current expenses:', expenses);

  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User';

  return (
    <div className="app-layout">
      {/* Navigation Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpenMobile={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        user={user}
      />

      {/* Main Workspace Wrapper */}
      <div className="main-wrapper">
        {/* Top Navigation Bar */}
        <Header
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen(true)}
          user={user}
        />

        {/* Dashboard Main Canvas */}
        {activeTab === 'expenses' ? (
          <ExpensesPage
            expenses={expenses}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            onOpenAddModal={() => setIsAddModalOpen(true)}
          />
        ) : activeTab === 'investments' ? (
          <InvestmentPage
            balance={currentBalance}
            spending={totalSpent}
            onOpenBalanceModal={() => setIsBalanceModalOpen(true)}
          />
        ) : activeTab === 'analytics' ? (
          <AnalyticsPage
            expenses={expenses}
            isTrendCleared={isTrendCleared}
            isRecentCleared={isRecentCleared}
            onResetTrendData={handleResetTrendData}
          />
        ) : activeTab === 'credit_debit' ? (
          <CreditDebitPage />
        ) : activeTab === 'profile' ? (
          <ProfilePage user={user} showLoggedOut={showLoggedOut} onSignOut={handleSignOut} />
        ) : activeTab === 'settings' ? (
          <SettingsPage
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onOpenPremiumModal={() => setIsPremiumModalOpen(true)}
          />
        ) : <main className="dashboard-canvas">
          {/* Header Greeting */}
          <div className="page-header">
            <div>
              <h1 className="page-title dashboard-greeting-title">{getTimeGreeting()}, {displayName}</h1>
              <p className="page-subtitle">
                Here's your financial summary for {new Date().toLocaleString('en-US', { month: 'long' } )}.
              </p>
            </div>
            <div className="page-header-actions">
              <button className="btn-add-balance" type="button" onClick={() => setIsBalanceModalOpen(true)}>
                <span className="material-symbols-outlined">account_balance_wallet</span>
                <span>Add Balance</span>
              </button>
              <button className="btn-add-expense page-add-expense" onClick={() => setIsAddModalOpen(true)}>
                <span className="material-symbols-outlined">add</span>
                <span>Add Expense</span>
              </button>
            </div>
          </div>

          {/* Top 3 KPI Metric Cards */}
          <div className="kpi-grid">
            {dynamicMetrics.map((metric) =>
              <MetricCard
                key={metric.id}
                title={metric.title}
                value={metric.value}
                subtitle={metric.subtitle}
                trend={metric.trend}
                trendLabel={metric.trendLabel}
                icon={metric.icon}
                iconBgClass={metric.iconBgClass}
                iconColorClass={metric.iconColorClass}
                actionLabel={metric.actionLabel}
                onAction={metric.onAction}
              />
            )}
          </div>

          {/* Analytics & Activity Split Content */}
          <div className="content-grid">
            {/* Left Column: Visual Charts */}
            <div className="charts-column">
              <SpendingTrend
                expenses={expenses}
                isDataCleared={isTrendCleared}
                onResetData={handleResetTrendData}
              />
            </div>

            {/* Right Column: Transaction Feed */}
            <RecentExpenses
              searchTerm={searchTerm}
              expenses={expenses}
              isDataCleared={isRecentCleared}
              onResetData={handleResetRecentData}
            />
          </div>

          {/* Reset All Button */}
          <div className="dashboard-reset-footer">
            <button type="button" className="btn-reset-all" onClick={handleResetAll}>
              <span className="material-symbols-outlined">restart_alt</span>
              <span>Reset All</span>
            </button>
          </div>
        </main>}
      </div>

      {/* Add Expense Dialog Modal */}
      <AddExpenseModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSaveExpense={handleAddExpense}
      />

      {/* Add / Update Balance Dialog Modal */}
      <AddBalanceModal
        isOpen={isBalanceModalOpen}
        onClose={() => setIsBalanceModalOpen(false)}
        currentBalance={currentBalance}
        onSaveBalance={handleSaveBalance}
      />

      {/* SpendWise Premium Modal */}
      <PremiumModal
        isOpen={isPremiumModalOpen}
        onClose={() => setIsPremiumModalOpen(false)}
      />
    </div>
  );
}

export default App;
