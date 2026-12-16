
import React from 'react';
import './LandingPage.css';
import { useNavigate } from 'react-router-dom';
function LandingPage() {
    const navigate = useNavigate();

  return (
    <div className="landing-page">
      <h1>Welcome to Spendwise</h1>
      <p>Take control of your money.</p>
    
     <button onClick={() => navigate('/home')}>
      GET STARTED
    </button>
    </div>
  );
}

export default LandingPage;
