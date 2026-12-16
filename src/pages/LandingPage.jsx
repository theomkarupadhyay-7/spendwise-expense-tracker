import { useNavigate } from 'react-router-dom';
import { TextRotate } from '../components/ui/text-rotate';
import { Floating, FloatingElement } from '../components/ui/parallax-floating';
import './LandingPage.css';

const rotatingPhrases = [
  'Smarter spending',
  'Better saving',
  'Financial awareness',
  'Pinpoint accuracy',
];

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <Floating sensitivity={1.2} className="landing-parallax-stage">
        <FloatingElement depth={18} className="landing-float-card landing-float-1">
          <span className="material-symbols-outlined">account_balance_wallet</span>
          <div>
            <small>Total Balance</small>
            <strong>₹12,450.00</strong>
          </div>
        </FloatingElement>

        <FloatingElement depth={26} className="landing-float-card landing-float-2">
          <span className="material-symbols-outlined">trending_up</span>
          <div>
            <small>Monthly Trend</small>
            <strong>On Track</strong>
          </div>
        </FloatingElement>

        <FloatingElement depth={14} className="landing-float-card landing-float-3">
          <span className="material-symbols-outlined">pie_chart</span>
          <div>
            <small>Categories</small>
            <strong>Auto-tracked</strong>
          </div>
        </FloatingElement>

        <FloatingElement depth={22} className="landing-float-card landing-float-4">
          <span className="material-symbols-outlined">savings</span>
          <div>
            <small>Investments</small>
            <strong>InvestWise</strong>
          </div>
        </FloatingElement>

        <div className="landing-hero">
          <div className="landing-badge">
            <span className="material-symbols-outlined icon-fill">account_balance_wallet</span>
            <span>SpendWise</span>
          </div>

          <h1 className="landing-title">
            Take control of your money with
          </h1>

          <div className="landing-rotate-wrap">
            <TextRotate
              texts={rotatingPhrases}
              rotationInterval={2500}
              staggerDuration={0.025}
              staggerFrom="last"
              mainClassName="landing-rotate-pill"
            />
          </div>

          <p className="landing-subtitle">
            Track daily expenses, manage your total balance, and plan smarter investments in one clean workspace.
          </p>

          <div className="landing-actions">
            <button type="button" className="landing-cta" onClick={() => navigate('/home')}>
              <span>GET STARTED</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </Floating>
    </div>
  );
}

export default LandingPage;
