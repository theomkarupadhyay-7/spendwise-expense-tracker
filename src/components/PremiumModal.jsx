const PREMIUM_FEATURES = [
  {
    icon: 'sync',
    title: 'Auto-import transactions',
    description: 'Sync bank, card, and UPI accounts so you never log manually.',
  },
  {
    icon: 'document_scanner',
    title: 'Receipt scanning',
    description: 'Snap a photo and the amount, date, and merchant fill in automatically.',
  },
  {
    icon: 'savings',
    title: 'Smart budgets and goals',
    description: 'Category budgets with rollover, plus savings targets you can track.',
  },
  {
    icon: 'insights',
    title: 'Advanced reports and forecasts',
    description: 'Trends over time and end-of-month spending predictions.',
  },
  {
    icon: 'group',
    title: 'Shared wallets and split expenses',
    description: 'Manage money with family, partners, or roommates.',
  },
  {
    icon: 'cloud_done',
    title: 'Export and backup',
    description: 'CSV/PDF reports and encrypted cloud sync across devices.',
  },
];

function PremiumModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay premium-overlay" onClick={onClose}>
      <div className="modal-card premium-modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <div className="modal-icon-badge premium-modal-badge">
              <span className="material-symbols-outlined icon-fill">workspace_premium</span>
            </div>
            <div>
              <h2 className="modal-title">SpendWise Premium</h2>
              <p className="premium-modal-subtitle">Everything you need to master your finances</p>
            </div>
          </div>
          <button className="modal-close-btn" type="button" onClick={onClose} aria-label="Close">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="premium-modal-body">
          <ul className="premium-features-list">
            {PREMIUM_FEATURES.map((feature) => (
              <li key={feature.title} className="premium-feature-item">
                <span className="material-symbols-outlined premium-feature-icon">
                  {feature.icon}
                </span>
                <div className="premium-feature-copy">
                  <strong>{feature.title}</strong>
                  <span>{feature.description}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="payment-gateway-box">
            <span className="material-symbols-outlined">lock</span>
            <span>Payment gateway coming soon</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PremiumModal;
