import { useState } from 'react';

const investmentOptions = [
  { name: 'Mutual Funds', url: 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/mutual-funds/', icon: 'pie_chart', description: 'Diversified funds managed by experts' },
  { name: 'ETF Stocks', icon: 'candlestick_chart', description: 'Trade baskets of listed securities' },
  { name: 'Gold', icon: 'diamond', description: 'Build a hedge with digital gold' },
  { name: 'Real Estate', icon: 'domain', description: 'Explore property-backed opportunities' },
];

const companies = [
  { name: 'Groww', logo: '/logos/groww.jpg', type: 'Investment platform', change: '-', status: 'Popular', url: 'https://groww.in/' },
  { name: 'Aditya Birla Capital', logo: '/logos/birla.webp', type: 'Mutual funds & wealth', change: '-', status: 'Featured', url: 'https://www.adityabirlacapital.com/' },
  { name: 'Tata Investment Corporation', type: 'Investment company', logo: './logos/tata.jpg',  change: '-', status: 'Steady', url: 'https://tatainvestment.com/' },
  { name: 'HDFC Asset Management', type: 'Mutual funds', change: '-', status: 'Featured', url: 'https://www.hdfcfund.com/' },
  { name: 'Zerodha', logo: './logos/box.png ',type: 'Stocks & ETFs', change: '-', status: 'Popular', url: 'https://zerodha.com/' },
];

function formatAmount(amount) {
  return `₹${Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function InvestmentPage({ balance, spending, onOpenBalanceModal }) {
  const [selectedOption, setSelectedOption] = useState(null);

  return (
    <main className="dashboard-canvas investment-page">
      <div className="page-header investment-page-header">
        <div>
          <p className="investment-eyebrow">SpendWise investing</p>
          <h1 className="investment-title"> <span>InvestWise</span></h1>
          <p className="page-subtitle">Grow your money with simple, informed choices.</p>
        </div>
      </div>

      <div className="investment-summary-grid">
        <div className="investment-summary-card balance-summary">
          <div className="investment-summary-icon"><span className="material-symbols-outlined">account_balance_wallet</span></div>
          <div className="investment-summary-copy">
            <span className="investment-summary-label">Total balance</span>
            <strong>{formatAmount(balance)}</strong>
            <span className="investment-summary-note">Available to plan your next move</span>
          </div>
          {onOpenBalanceModal && (
            <button type="button" className="metric-action-btn investment-balance-btn" onClick={onOpenBalanceModal}>
              <span className="material-symbols-outlined">add</span>
              <span>Add Balance</span>
            </button>
          )}
        </div>
        <div className="investment-summary-card spending-summary">
          <div className="investment-summary-icon"><span className="material-symbols-outlined">trending_up</span></div>
          <div>
            <span className="investment-summary-label">Monthly spending</span>
            <strong>{formatAmount(spending)}</strong>
            <span className="investment-summary-note">Keep your goals in sight</span>
          </div>
        </div>
      </div>

      <section className="investment-section">
        <div className="investment-section-heading">
          <div>
            <h2>Investment options</h2>
            <p>Choose a path that matches your goals.</p>
          </div>
          <span className="material-symbols-outlined section-heading-mark"></span>
        </div>
        <div className="investment-options-grid">
          {investmentOptions.map((option) => (
            <div className={`investment-option ${selectedOption === option.name ? 'selected' : ''}`} key={option.name}>
              <div className="investment-option-icon">
                <span className="material-symbols-outlined">{option.icon}</span>
              </div>
              <div className="investment-option-copy">
                <h3>{option.name}</h3>
                <p>{option.description}</p>
              </div>
              {option.url ? (
                <a
                  className="invest-button"
                  href={option.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSelectedOption(option.name)}
                >
                  {selectedOption === option.name ? 'Selected' : 'Invest'}
                </a>
              ) : (
                <button
                  className="invest-button"
                  type="button"
                  onClick={() => setSelectedOption(option.name)}
                >
                  {selectedOption === option.name ? 'Selected' : 'Invest'}
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="investment-section company-section">
        <div className="investment-section-heading">
          <div>
            <h2>Explore companies</h2>
            <p>Discover popular Indian investment platforms and companies.</p>
          </div>
          <span className="company-market-status"><span /> </span>
        </div>
        <div className="company-table-wrap">
          <div className="company-table company-table-head">
            <span>Company</span>
            <span>Type</span>
            <span>Action</span>
          </div>
          {companies.map((company) => (
            <a
              className="company-table company-table-row"
              href={company.url}
              target="_blank"
              rel="noopener noreferrer"
              key={company.name}
            >
              <span className="company-name-cell">
                {company.logo ? (
  <img
    className="company-logo"
    src={company.logo}
    alt={`${company.name} logo`}
  />
) : (
  <span className="company-avatar">{company.name.charAt(0)}</span>
)}
                <span><strong>{company.name}</strong><small>{company.status}</small></span>
              </span>
              <span className="company-type">{company.type}</span>
              <span className="company-change">{company.change}</span>
              <span className="company-action">View <span className="material-symbols-outlined">arrow_forward</span></span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

export default InvestmentPage;
// spenwiseomkar