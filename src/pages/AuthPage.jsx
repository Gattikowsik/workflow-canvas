import { useState } from 'react';
import Login from '../components/Auth/Login';
import Signup from '../components/Auth/Signup';
import './AuthPage.css';

function AuthPage({ onLogin }) {
  const [isLoginMode, setIsLoginMode] = useState(true);

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1>Workflow Canvas</h1>
          <p className="auth-subtitle">Build visual workflows with ease</p>
        </div>
        
        <div className="auth-tabs">
          <button
            className={`auth-tab ${isLoginMode ? 'active' : ''}`}
            onClick={() => setIsLoginMode(true)}
          >
            Login
          </button>
          <button
            className={`auth-tab ${!isLoginMode ? 'active' : ''}`}
            onClick={() => setIsLoginMode(false)}
          >
            Sign Up
          </button>
        </div>

        <div className="auth-form-container">
          {isLoginMode ? (
            <Login onLogin={onLogin} onToggle={toggleMode} />
          ) : (
            <Signup onLogin={onLogin} onToggle={toggleMode} />
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
