import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container } from 'reactstrap';
import axios from 'axios';
import '../../styles/loginowner.css';
import signinimp from '../../assets/loginSignup-assets/signin.svg';

const LoginOwner = () => {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!loginEmail || !loginPassword) {
      setError('Both fields are required');
      return;
    }

    try {
      const response = await axios.post('http://localhost:8080/api/v2/users/ownerlogin', {
        emailId: loginEmail,
        password: loginPassword
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 200) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('role', 'owner');  // Set role in localStorage
        navigate('/ownerhome');
        window.dispatchEvent(new Event('storage'));
      } else {
        setError(response.data.message || 'Login failed');
      }
    } catch (error) {
      setError(error.response?.data?.message || error.response?.data || 'An error occurred. Please try again later.');
    }
  };

  return (
    <Container className='signupbox'>
      <div className='login_signup'>
        <div className='left'>
          <div className="container-form">
            <div className="header-form">
              <div className="text">Login as Owner</div>
              <div className="underline"></div>
            </div>
            <div className="inputs-form">
              <div className="input-form">
                <input
                  type='email'
                  name='email'
                  placeholder='Email'
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
              </div>
              <div className="input-form">
                <input
                  type='password'
                  name='password'
                  placeholder='Password'
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />
              </div>
            </div>
            {error && <div className="error-message">{error}</div>}
            <div className="submit-container">
              <button className='submit' onClick={handleLogin}>Login</button>
            </div>
            <div className="new-user-message">
              <p>New owner? <Link to='/signupowner'>Create an account</Link></p>
            </div>
          </div>
        </div>
        <div className='right'>
          <img className="signupimg" src={signinimp} alt="Sign In" />
        </div>
      </div>
    </Container>
  );
};

export default LoginOwner;
