import { useState } from 'react';

const QUICK_AMOUNTS = [500, 1000, 5000, 10000];

const BALANCE_SOURCES = [
  { id: 'salary', label: 'Salary', icon: 'work' },
  { id: 'bank_transfer', label: 'Bank', icon: 'account_balance' },
  { id: 'cash', label: 'Cash', icon: 'payments' },
  { id: 'other', label: 'Other', icon: 'savings' },
];

function formatCurrency(value) {
  return `₹${Number(value).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function AddBalanceModal({ isOpen, onClose, currentBalance, onSaveBalance }) {
  const [mode, setMode] = useState('add');
  const [amount, setAmount] = useState('');
  const [source, setSource] = useState('salary');
  const [note, setNote] = useState('');

  if (!isOpen) return null;

  const numericAmount = Number(amount);
  const hasValidAmount = amount !== '' && Number.isFinite(numericAmount) && (mode === 'set' ? numericAmount >= 0 : numericAmount > 0);
  const previewBalance = hasValidAmount
    ? (mode === 'set' ? numericAmount : currentBalance + numericAmount)
    : currentBalance;

  const handleQuickAmount = (preset) => {
    if (mode === 'set') {
      setAmount(String(preset));
      return;
    }
    const existing = Number(amount);
    const nextValue = Number.isFinite(existing) && existing > 0 ? existing + preset : preset;
    setAmount(String(nextValue));
  };

  const resetAndClose = () => {
    setMode('add');
    setAmount('');
    setSource('salary');
    setNote('');
    onClose();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!hasValidAmount) return;

    onSaveBalance({
      mode,
      amount: numericAmount,
      source,
      note: note.trim(),
    });

    resetAndClose();
  };

  return (
    <div className="modal-overlay" onClick={resetAndClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <div className="modal-icon-badge">
              <span className="material-symbols-outlined">account_balance_wallet</span>
            </div>
            <h2 className="modal-title">Update Total Balance</h2>
          </div>
          <button className="modal-close-btn" type="button" onClick={resetAndClose} aria-label="Close">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="balance-mode-tabs" role="tablist" aria-label="Balance update options">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'add'}
              className={`balance-mode-tab ${mode === 'add' ? 'active' : ''}`}
              onClick={() => {
                setMode('add');
                setAmount('');
              }}
            >
              <span className="material-symbols-outlined">add_circle</span>
              <span>Add Funds</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'set'}
              className={`balance-mode-tab ${mode === 'set' ? 'active' : ''}`}
              onClick={() => {
                setMode('set');
                setAmount(currentBalance.toFixed(2));
              }}
            >
              <span className="material-symbols-outlined">tune</span>
              <span>Set Balance</span>
            </button>
          </div>

          <div className="hero-amount-wrapper">
            <label htmlFor="balance-amount" className="amount-label">
              {mode === 'add' ? 'Amount to Add' : 'New Total Balance'}
            </label>
            <div className="amount-input-group">
              <span className="currency-symbol">₹</span>
              <input
                id="balance-amount"
                type="number"
                step="0.01"
                min={mode === 'set' ? '0' : '0.01'}
                placeholder="0.00"
                className="amount-input"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                autoFocus
                required
              />
            </div>
            <div className="amount-underline"></div>

            <div className="quick-amount-row">
              {QUICK_AMOUNTS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className="quick-amount-chip"
                  onClick={() => handleQuickAmount(preset)}
                >
                  {mode === 'add' ? '+' : ''}₹{preset.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
          </div>

          <div className="balance-preview-banner">
            <div className="balance-preview-item">
              <span>Current Balance</span>
              <strong>{formatCurrency(currentBalance)}</strong>
            </div>
            <span className="material-symbols-outlined balance-preview-arrow">arrow_forward</span>
            <div className="balance-preview-item">
              <span>Updated Balance</span>
              <strong className="balance-preview-new">{formatCurrency(previewBalance)}</strong>
            </div>
          </div>

          {mode === 'add' && (
            <div className="form-grid">
              <div className="form-field full-width">
                <label className="field-label">Funding Source</label>
                <div className="payment-grid">
                  {BALANCE_SOURCES.map((option) => (
                    <label
                      key={option.id}
                      className={`payment-tile ${source === option.id ? 'active' : ''}`}
                    >
                      <input
                        type="radio"
                        name="balance_source"
                        value={option.id}
                        checked={source === option.id}
                        onChange={(event) => setSource(event.target.value)}
                        className="sr-only"
                      />
                      <span className="material-symbols-outlined">{option.icon}</span>
                      <span className="tile-text">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-field full-width">
                <label htmlFor="balance-note" className="field-label">Note (Optional)</label>
                <input
                  id="balance-note"
                  type="text"
                  className="form-input"
                  placeholder="e.g., Monthly salary, freelance payout"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                />
              </div>
            </div>
          )}

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={resetAndClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={!hasValidAmount}>
              <span className="material-symbols-outlined">check</span>
              <span>{mode === 'add' ? 'Add to Balance' : 'Save Balance'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBalanceModal;
