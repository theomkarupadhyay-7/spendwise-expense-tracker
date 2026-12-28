import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import './AuthPage.css';

const VALID_MODES = ['login', 'register', 'forgot', 'recovery'];

function AuthPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const requestedMode = searchParams.get('mode');
  const initialMode = VALID_MODES.includes(requestedMode) ? requestedMode : 'login';

  const [mode, setMode] = useState(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successTitle, setSuccessTitle] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [hasPasswordError, setHasPasswordError] = useState(false);
  const [isShakingPassword, setIsShakingPassword] = useState(false);

  const triggerPasswordError = () => {
    setHasPasswordError(true);
    setIsShakingPassword(false);
    requestAnimationFrame(() => {
      setIsShakingPassword(true);
    });
  };

  useEffect(() => {
    if (!isShakingPassword) return;
    const timerId = setTimeout(() => {
      setIsShakingPassword(false);
    }, 380);
    return () => clearTimeout(timerId);
  }, [isShakingPassword]);

  useEffect(() => {
    if (!successTitle) return;
    const timerId = setTimeout(() => {
      navigate('/home');
    }, 1400);
    return () => clearTimeout(timerId);
  }, [successTitle, navigate]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setMode('recovery');
        setSearchParams({ mode: 'recovery' });
        setErrorMessage('');
        setSuccessMessage('');
      }
    });

    return () => subscription.unsubscribe();
  }, [setSearchParams]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setSearchParams({ mode: nextMode });
    setErrorMessage('');
    setSuccessMessage('');
    setHasPasswordError(false);
    setIsShakingPassword(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setHasPasswordError(false);

    if (!isSupabaseConfigured || !supabase) {
      setErrorMessage(
        'Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env.local file and restart the dev server.'
      );
      return;
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          setErrorMessage(error.message);
          triggerPasswordError();
        } else {
          setSuccessTitle('Login Successful');
        }
      } else if (mode === 'register') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
            },
          },
        });

        if (error) {
          setErrorMessage(error.message);
        } else if (data.session) {
          setSuccessTitle('Registered Successfully');
        } else {
          setSuccessMessage(
            'Registered Successfully! Please check your email to confirm your address before signing in.'
          );
        }
      } else if (mode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/auth?mode=recovery`,
        });

        if (error) {
          setErrorMessage(error.message);
          triggerPasswordError();
        } else {
          setSuccessMessage(
            'Password reset link sent! Check your email inbox and click the link to set a new password.'
          );
        }
      } else if (mode === 'recovery') {
        if (password !== confirmPassword) {
          setErrorMessage('Passwords do not match.');
          triggerPasswordError();
          setLoading(false);
          return;
        }

        const { error } = await supabase.auth.updateUser({
          password,
        });

        if (error) {
          setErrorMessage(error.message);
          triggerPasswordError();
        } else {
          setSuccessMessage('Password updated successfully! Redirecting to dashboard...');
          setTimeout(() => navigate('/home'), 1200);
        }
      }
    } catch {
      setErrorMessage('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const titleByMode = {
    login: 'Welcome back',
    register: 'Create your account',
    forgot: 'Reset your password',
    recovery: 'Set a new password',
  };

  const subtitleByMode = {
    login: '',
    register: '',
    forgot: 'Enter your account email and we will send you a password recovery link.',
    recovery: 'Choose a strong new password for your SpendWise account.',
  };

  const submitLabelByMode = {
    login: 'Login',
    register: 'Create Account',
    forgot: 'Send Reset Link',
    recovery: 'Update Password',
  };

  if (successTitle) {
    return (
      <div className="auth-page">
        <div className="auth-success-plain" role="status" aria-live="polite">
          <div className="auth-success-tick-stage">
            <div className="auth-success-tick-circle">
              <span className="material-symbols-outlined">check</span>
            </div>
          </div>
          <h1 className="auth-success-title">{successTitle}</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <button type="button" className="auth-back-btn" onClick={() => navigate('/home')}>
          <span className="material-symbols-outlined">arrow_back</span>
          <span></span>
        </button>

        <div className="auth-brand">
          <span className="material-symbols-outlined icon-fill">account_balance_wallet</span>
          <span>SpendWise</span>
        </div>

        <h1 className="auth-title">{titleByMode[mode]}</h1>
        <p className="auth-subtitle">{subtitleByMode[mode]}</p>

        {(mode === 'login' || mode === 'register') && (
          <div className="auth-mode-tabs" role="tablist" aria-label="Authentication mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={`auth-mode-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => switchMode('login')}
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              className={`auth-mode-tab ${mode === 'register' ? 'active' : ''}`}
              onClick={() => switchMode('register')}
            >
              Register
            </button>
          </div>
        )}

        {!isSupabaseConfigured && (
          <div className="auth-alert auth-alert-warning">
            <span className="material-symbols-outlined">info</span>
            <span>
              Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to{' '}
              <code>.env.local</code> to enable authentication.
            </span>
          </div>
        )}

        {errorMessage && (
          <div className="auth-alert auth-alert-error" role="alert">
            <span className="material-symbols-outlined">error</span>
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="auth-alert auth-alert-success" role="status">
            <span className="material-symbols-outlined">check_circle</span>
            <span>{successMessage}</span>
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="auth-field">
              <label htmlFor="auth-name">Full Name</label>
              <input
                id="auth-name"
                type="text"
                placeholder="Enter your name"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                required
              />
            </div>
          )}

          {(mode === 'login' || mode === 'register' || mode === 'forgot') && (
            <div className="auth-field">
              <label htmlFor="auth-email">Email</label>
              <input
                id="auth-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
          )}

          {(mode === 'login' || mode === 'register' || mode === 'recovery') && (
            <div className="auth-field">
              <div className="auth-field-header">
                <label htmlFor="auth-password">
                  {mode === 'recovery' ? 'New Password' : 'Password'}
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    className="auth-forgot-btn"
                    onClick={() => switchMode('forgot')}
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className={`auth-password-wrap ${isShakingPassword ? 'auth-input-shake' : ''}`}>
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  className={hasPasswordError ? 'auth-input-error' : ''}
                  placeholder="Minimum 6 characters"
                  minLength={6}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    if (hasPasswordError) setHasPasswordError(false);
                  }}
                  required
                />
                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                >
                  <span className="material-symbols-outlined">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>
          )}

          {mode === 'recovery' && (
            <div className="auth-field">
              <label htmlFor="auth-confirm-password">Confirm New Password</label>
              <input
                id="auth-confirm-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Re-enter new password"
                minLength={6}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                required
              />
            </div>
          )}

          <button
            type="submit"
            className={`auth-submit-btn ${mode === 'register' ? 'register' : 'login'}`}
            disabled={loading}
          >
            {loading ? 'Please wait...' : submitLabelByMode[mode]}
          </button>

          {(mode === 'forgot' || mode === 'recovery') && (
            <button
              type="button"
              className="auth-secondary-link"
              onClick={() => switchMode('login')}
            >
              Back to Login
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default AuthPage;
