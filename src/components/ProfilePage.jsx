function ProfilePage() {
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
          <button type="button" className="btn-auth-login">
            Login
          </button>
          <button type="button" className="btn-auth-register">
            Register
          </button>
        </div>
      </section>
    </main>
  );
}

export default ProfilePage;
