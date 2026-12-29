function Sidebar({ activeTab, setActiveTab, isOpenMobile, onCloseMobile, onOpenPremiumModal, user }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'expenses', label: 'Expenses', icon: 'payments' },
    { id: 'investments', label: 'Investments', icon: 'show_chart' },
    { id: 'analytics', label: 'Analytics', icon: 'insights' },
    { id: 'credit_debit', label: 'Credit / Debit', icon: 'swap_horiz' },
    { id: 'settings', label: 'Settings', icon: 'settings' },
  ];

  return (
    <>
      {/* Mobile backdrop overlay */}
      {isOpenMobile && (
        <div
          className="mobile-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${isOpenMobile ? 'mobile-open' : ''}`}>
        {/* Brand Header */}
        <div className="sidebar-brand">
          <button
            type="button"
            className="sidebar-brand-btn"
            onClick={() => {
              setActiveTab('dashboard');
              onCloseMobile();
            }}
            aria-label="Go to Dashboard"
          >
            <span className="material-symbols-outlined icon-fill brand-icon">
              account_balance_wallet
            </span>
            <span className="brand-title">SpendWise</span>
          </button>
          {/* Mobile close button */}
          <button className="mobile-close-btn" onClick={onCloseMobile} aria-label="Close sidebar">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                className={`nav-link ${isActive ? 'active' : ''} ${item.disabled ? 'disabled' : ''}`}
                onClick={() => {
                  if (!item.disabled) {
                    setActiveTab(item.id);
                    onCloseMobile();
                  }
                }}
                aria-disabled={item.disabled}
              >
                <span className={`material-symbols-outlined ${isActive ? 'icon-fill' : ''}`}>
                  {item.icon}
                </span>
                <span className="nav-text">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Section: Add Expense Button & Profile */}
        <div className="sidebar-footer">
          <div className="premium-card">
            <div className="premium-card-icon">
              <span className="material-symbols-outlined icon-fill">workspace_premium</span>
            </div>
            <div className="premium-card-copy">
              <strong>Get SpendWise Premium</strong>
              <span>Unlock premium features</span>
            </div>
            <button
              className="premium-cta"
              type="button"
              onClick={() => {
                onOpenPremiumModal?.();
                onCloseMobile();
              }}
            >
              Buy Now
            </button>
          </div>

          <button
            type="button"
            className={`user-profile user-profile-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('profile');
              onCloseMobile();
            }}
          >
            {user?.user_metadata?.avatar_url ? (
              <img
                src={user.user_metadata.avatar_url}
                alt={user.user_metadata?.full_name || user.email}
                className="user-avatar"
              />
            ) : (
              <div className={`user-avatar user-avatar-fallback ${user ? 'signed-in' : ''}`}>
                {user ? (
                  <span>{(user.user_metadata?.full_name || user.email || 'U').charAt(0).toUpperCase()}</span>
                ) : (
                  <span className="material-symbols-outlined">person</span>
                )}
              </div>
            )}
            <div className="user-info">
              <span className="user-name">{user?.user_metadata?.full_name || (user ? 'Account' : 'You')}</span>
              <span className="user-plan">{user ? user.email : 'Regular User'}</span>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
