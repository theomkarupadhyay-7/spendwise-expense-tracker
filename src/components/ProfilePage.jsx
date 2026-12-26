import { useNavigate } from 'react-router-dom';

function ProfilePage({ user, showLoggedOut = false, onSignOut }) {
  const navigate = useNavigate();

  if (showLoggedOut) {
    return (
      <main className="dashboard-canvas profile-page">
        <section className="profile-status-plain" role="status" aria-live="polite">
          <div className="profile-status-tick-circle">
            <span className="material-symbols-outlined">check</span>
          </div>
          <h1 className="profile-status-title">Logged Out</h1>
        </section>
      </main>
    );
  }

  if (user) {
    const displayName = user.user_metadata?.full_name || user.email || 'SpendWise User';

    return (
      <main className="dashboard-canvas profile-page">
        <section className="profile-empty-content profile-signed-in">
          <div className="profile-icon-stage">
            <div className="profile-empty-icon profile-verified-icon">
              <span className="material-symbols-outlined">verified_user</span>
            </div>
            <span className="profile-floating-wave" aria-hidden="true">👋</span>
          </div>

          <div className="profile-greeting">
            <h1 className="profile-hello-heading">Hello!</h1>
            <p className="profile-username-slim">{displayName}</p>
          </div>

          <p className="profile-empty-subtitle">
            Signed in as {user.email}. Your account is connected with Supabase.
          </p>

          <div className="profile-auth-actions">
            <button type="button" className="btn-auth-register" onClick={onSignOut}>
              Sign Out
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="dashboard-canvas profile-page">
      <section className="profile-empty-content">
        <div className="profile-icon-stage">
          <div className="profile-empty-icon">
            <span className="material-symbols-outlined">person</span>
          </div>
          <span className="profile-floating-qmark" aria-hidden="true">?</span>
        </div>

        <h1 className="profile-empty-title">
          <strong>ALL QUIET ON THIS FRONT</strong>
        </h1>

        <p className="profile-empty-subtitle">
          Login to let us know more about you, save and track your money accurately without losing it.
        </p>

        <div className="profile-auth-actions">
          <button
            type="button"
            className="btn-auth-login"
            onClick={() => navigate('/auth?mode=login')}
          >
            Login
          </button>
          <button
            type="button"
            className="btn-auth-register"
            onClick={() => navigate('/auth?mode=register')}
          >
            Register
          </button>
        </div>
      </section>
    </main>
  );
}

export default ProfilePage;
