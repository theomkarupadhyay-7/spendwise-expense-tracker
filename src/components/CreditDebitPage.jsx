import { useEffect, useState } from 'react';

const getTodayDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatCurrency = (amount) =>
  `₹${Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

function CreditDebitPage() {
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem('spendwise-credit-debit');
    return saved ? JSON.parse(saved) : [];
  });
  const [type, setType] = useState('lent');
  const [person, setPerson] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(getTodayDate);
  const [note, setNote] = useState('');

  useEffect(() => {
    localStorage.setItem('spendwise-credit-debit', JSON.stringify(entries));
  }, [entries]);

  const handleAddEntry = (event) => {
    event.preventDefault();
    const numericAmount = Number(amount);
    if (!person.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0) return;

    setEntries((prev) => [
      {
        id: Date.now(),
        type,
        person: person.trim(),
        amount: numericAmount,
        date,
        note: note.trim(),
        settled: false,
      },
      ...prev,
    ]);

    setPerson('');
    setAmount('');
    setNote('');
    setDate(getTodayDate());
  };

  const toggleSettled = (id) => {
    setEntries((prev) =>
      prev.map((entry) =>
        entry.id === id ? { ...entry, settled: !entry.settled } : entry
      )
    );
  };

  const deleteEntry = (id) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  };

  const lentEntries = entries.filter((entry) => entry.type === 'lent');
  const borrowedEntries = entries.filter((entry) => entry.type === 'borrowed');

  const totalLent = lentEntries
    .filter((entry) => !entry.settled)
    .reduce((sum, entry) => sum + Number(entry.amount || 0), 0);

  const totalBorrowed = borrowedEntries
    .filter((entry) => !entry.settled)
    .reduce((sum, entry) => sum + Number(entry.amount || 0), 0);

  const netBalance = totalLent - totalBorrowed;

  const renderRecordItem = (entry) => (
    <div
      key={entry.id}
      className={`cd-record-item ${entry.settled ? 'settled' : ''}`}
    >
      <div className={`expense-icon-badge ${entry.type === 'lent' ? 'cd-lent-badge' : 'bg-error-container text-error'}`}>
        <span className="material-symbols-outlined">
          {entry.type === 'lent' ? 'arrow_upward' : 'arrow_downward'}
        </span>
      </div>

      <div className="expense-details">
        <div className="expense-name">
          {entry.person}{' '}
          {entry.settled && <span className="cd-status-tag settled">Settled</span>}
        </div>
        <div className="expense-meta">
          {entry.date}{entry.note ? ` · ${entry.note}` : ''}
        </div>
      </div>

      <div className="cd-record-right">
        <span className={`cd-record-amount ${entry.type}`}>
          {entry.type === 'lent' ? '+' : '-'}{formatCurrency(entry.amount)}
        </span>
        <div className="cd-record-actions">
          <button
            type="button"
            className="cd-icon-action"
            title={entry.settled ? 'Mark as pending' : 'Mark as settled'}
            aria-label={entry.settled ? 'Mark as pending' : 'Mark as settled'}
            onClick={() => toggleSettled(entry.id)}
          >
            <span className="material-symbols-outlined">
              {entry.settled ? 'undo' : 'check_circle'}
            </span>
          </button>
          <button
            type="button"
            className="cd-icon-action delete"
            title="Delete record"
            aria-label="Delete record"
            onClick={() => deleteEntry(entry.id)}
          >
            <span className="material-symbols-outlined">delete</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <main className="dashboard-canvas credit-debit-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Credit / Debit</h1>
          <p className="page-subtitle">Keep track of money you lent and money you borrowed.</p>
        </div>
      </div>

      <div className="kpi-grid">
        <div className="metric-card">
          <div className="metric-header">
            <h3 className="metric-title">Money Lent</h3>
            <div className="metric-icon-badge cd-lent-badge">
              <span className="material-symbols-outlined">arrow_upward</span>
            </div>
          </div>
          <div className="metric-value">{formatCurrency(totalLent)}</div>
          <div className="metric-footer">
            <span className="metric-subtitle">Pending to receive</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <h3 className="metric-title">Money Borrowed</h3>
            <div className="metric-icon-badge bg-error-container text-error">
              <span className="material-symbols-outlined">arrow_downward</span>
            </div>
          </div>
          <div className="metric-value">{formatCurrency(totalBorrowed)}</div>
          <div className="metric-footer">
            <span className="metric-subtitle">Pending to pay back</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <h3 className="metric-title">Net Balance</h3>
            <div className="metric-icon-badge bg-primary-fixed text-primary-container">
              <span className="material-symbols-outlined">swap_horiz</span>
            </div>
          </div>
          <div className="metric-value">
            {netBalance < 0 ? `-${formatCurrency(Math.abs(netBalance))}` : formatCurrency(netBalance)}
          </div>
          <div className="metric-footer">
            <span className="metric-subtitle">
              {netBalance >= 0 ? 'Overall receivable' : 'Overall payable'}
            </span>
          </div>
        </div>
      </div>

      <section className="chart-card cd-form-card">
        <div className="card-header">
          <h3 className="card-title">Add Record</h3>
          <div className="cd-type-tabs" role="tablist" aria-label="Record type">
            <button
              type="button"
              role="tab"
              aria-selected={type === 'lent'}
              className={`cd-type-tab ${type === 'lent' ? 'active lent' : ''}`}
              onClick={() => setType('lent')}
            >
              <span className="material-symbols-outlined">arrow_upward</span>
              <span>I Lent (Credit)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={type === 'borrowed'}
              className={`cd-type-tab ${type === 'borrowed' ? 'active borrowed' : ''}`}
              onClick={() => setType('borrowed')}
            >
              <span className="material-symbols-outlined">arrow_downward</span>
              <span>I Borrowed (Debit)</span>
            </button>
          </div>
        </div>

        <form className="cd-form cd-form-inline" onSubmit={handleAddEntry}>
          <div className="form-field">
            <label htmlFor="cd-person" className="field-label">Person Name</label>
            <input
              id="cd-person"
              type="text"
              className="form-input"
              placeholder="e.g., Rahul, Priya"
              value={person}
              onChange={(event) => setPerson(event.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="cd-amount" className="field-label">Amount (₹)</label>
            <input
              id="cd-amount"
              type="number"
              step="0.01"
              min="0.01"
              className="form-input"
              placeholder="0.00"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="cd-date" className="field-label">Date</label>
            <input
              id="cd-date"
              type="date"
              className="form-input"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="cd-note" className="field-label">Note (Optional)</label>
            <input
              id="cd-note"
              type="text"
              className="form-input"
              placeholder="e.g., Dinner split"
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary cd-submit-btn">
            <span className="material-symbols-outlined">add</span>
            <span>{type === 'lent' ? 'Save Lent' : 'Save Borrowed'}</span>
          </button>
        </form>
      </section>

      <div className="cd-records-split">
        <section className="recent-expenses-card">
          <div className="card-header">
            <h3 className="card-title">Lent Records</h3>
            <span className="cd-status-tag lent">{lentEntries.length} total</span>
          </div>

          <div className="cd-records-list">
            {lentEntries.length > 0 ? (
              lentEntries.map(renderRecordItem)
            ) : (
              <div className="month-empty-state">
                <span className="material-symbols-outlined">arrow_upward</span>
                <strong>No lent records</strong>
                <span>Money you gave to others will appear here.</span>
              </div>
            )}
          </div>
        </section>

        <section className="recent-expenses-card">
          <div className="card-header">
            <h3 className="card-title">Borrowed Records</h3>
            <span className="cd-status-tag borrowed">{borrowedEntries.length} total</span>
          </div>

          <div className="cd-records-list">
            {borrowedEntries.length > 0 ? (
              borrowedEntries.map(renderRecordItem)
            ) : (
              <div className="month-empty-state">
                <span className="material-symbols-outlined">arrow_downward</span>
                <strong>No borrowed records</strong>
                <span>Money you owe to others will appear here.</span>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

export default CreditDebitPage;
