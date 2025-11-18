import React from 'react';
import { useNavigate } from 'react-router-dom';
import SignInForm from '../components/SignIn';
import './SignInPage.css';

function SignInPage() {
  const navigate = useNavigate();

  const handleSignInSuccess = () => {
    navigate('/dashboard');
  };

  return (
    <div className="signin-page">
      <div className="signin-container">
        <SignInForm onSuccess={handleSignInSuccess} />
      </div>
    </div>
  );
}

export default SignInPage;
