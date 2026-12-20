import { useEffect, useRef, useState } from 'react';

function Header({ searchTerm, setSearchTerm, theme, onToggleTheme, onToggleMobileSidebar, user }) {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    if (!isNotificationsOpen) return;
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isNotificationsOpen]);

  return (
    <header className="top-header">
      {/* Mobile Menu Button */}
      <button className="mobile-menu-btn" onClick={onToggleMobileSidebar} aria-label="Open Menu">
        <span className="material-symbols-outlined">menu</span>
      </button>

      {/* Search Input Box */}
      <div className="search-container">
        <span className="material-symbols-outlined search-icon">search</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search transactions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Header Actions */}
      <div className="header-actions">
        <button
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          <span className="material-symbols-outlined">
            {theme === 'light' ? 'dark_mode' : 'light_mode'}
          </span>
        </button>
        <div className="notification-wrapper" ref={notificationRef}>
          <button
            type="button"
            className="icon-btn"
            aria-label="Notifications"
            aria-expanded={isNotificationsOpen}
            onClick={() => setIsNotificationsOpen((open) => !open)}
          >
            <span className="material-symbols-outlined">notifications</span>
          </button>
          {isNotificationsOpen && (
            <div className="notification-popover" role="dialog" aria-label="Notifications">
              <div className="notification-popover-header">Notifications</div>
              <div className="notification-popover-empty">
                <span className="material-symbols-outlined">notifications_off</span>
                <span>NO RECENT NOTIFICATIONS</span>
              </div>
            </div>
          )}
        </div>
        {user?.user_metadata?.avatar_url ? (
          <img
            src={user.user_metadata.avatar_url}
            alt={user.user_metadata?.full_name || user.email}
            className="header-avatar"
          />
        ) : (
          <div
            className={`header-avatar header-avatar-fallback ${user ? 'signed-in' : ''}`}
            title={user ? (user.user_metadata?.full_name || user.email) : 'Guest'}
          >
            {user ? (
              <span>{(user.user_metadata?.full_name || user.email || 'U').charAt(0).toUpperCase()}</span>
            ) : (
              <span className="material-symbols-outlined">person</span>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
