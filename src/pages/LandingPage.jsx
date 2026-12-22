import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TextRotate } from '../components/ui/text-rotate';
import { Floating, FloatingElement } from '../components/ui/parallax-floating';
import img1 from '../assets/img1.jpg';
import img2 from '../assets/img2.jpg';
import img3 from '../assets/img3.webp';
import img4 from '../assets/img4.avif';
import './LandingPage.css';

const rotatingPhrases = [
  'Smarter spending',
  'Better saving',
  'Every rupee kept is leverage.',
  'Our expertise, your investment',
  'Your Money, in action',
];

function LandingPage() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('spendwise-theme');
    return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('spendwise-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className={`landing-page ${theme === 'light' ? 'landing-light' : ''}`}>
      <section className="landing-hero-section">
        <Floating sensitivity={0.9} className="landing-parallax-stage">
          <FloatingElement depth={14} className="landing-float-card landing-float-1">
            <div className="landing-float-frame landing-float-tilt-1">
              <img src={img3} alt="Expense overview preview" className="landing-float-img" />
            </div>
          </FloatingElement>

          <FloatingElement depth={20} className="landing-float-card landing-float-2">
            <div className="landing-float-frame landing-float-tilt-2">
              <img src={img2} alt="Savings and budget preview" className="landing-float-img" />
            </div>
          </FloatingElement>

          <FloatingElement depth={12} className="landing-float-card landing-float-3">
            <div className="landing-float-frame landing-float-tilt-3">
              <img src={img4} alt="Spending insights preview" className="landing-float-img" />
            </div>
          </FloatingElement>

          <FloatingElement depth={18} className="landing-float-card landing-float-4">
            <div className="landing-float-frame landing-float-tilt-4">
              <img src={img1} alt="Financial planning preview" className="landing-float-img" />
            </div>
          </FloatingElement>

          <div className="landing-hero">
            <button
              type="button"
              className="landing-badge landing-theme-switch"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              aria-pressed={theme === 'light'}
              title={`Click to switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              <span className="material-symbols-outlined icon-fill">account_balance_wallet</span>
              <span>SpendWise</span>
            </button>

            <h1 className="landing-title">
              Keep your money Safe and Sound!
            </h1>

            <div className="landing-rotate-wrap">
              <TextRotate
                texts={rotatingPhrases}
                rotationInterval={3000}
                staggerDuration={0.025}
                staggerFrom="last"
                mainClassName="landing-rotate-pill"
              />
            </div>

            <p className="landing-subtitle">
              Track expenses, manage budgets , invest and make smarter financial decisions — all in one place.
            </p>

            <div className="landing-actions">
              <button type="button" className="landing-cta" onClick={() => navigate('/home')}>
                <span>Get Started</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <button
                type="button"
                className="landing-learn-more"
                onClick={() => window.open('https://github.com/theomkarupadhyay-7/spendwise-expense-tracker', '_blank')}
              >
                <span>Learn More</span>
              </button>
            </div>
          </div>
        </Floating>
      </section>
    </div>
  );
}

export default LandingPage;
