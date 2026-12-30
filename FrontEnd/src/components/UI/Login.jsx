import React, { useState } from 'react';
import '../../styles/signupcustomer.css';
import { Container } from 'reactstrap';
import signinimp from '../../assets/loginSignup-assets/signin.svg';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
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
      const response = await axios.post('http://localhost:8080/api/v1/users/customerlogin', {
        emailId: loginEmail,
        password: loginPassword
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 200) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('role', 'customer'); // Set role in localStorage
        navigate('/customerdashboard');
        window.dispatchEvent(new Event('storage')); // Manually trigger the storage event to update state
      } else {
        setError(response.data.message || 'Login failed');
      }
    } catch (error) {
      setError('An error occurred. Please try again later.');
    }
  };

  return (
    <Container className='signupbox'>
      <div className='login_signup'>
        <div className='left'>
          <div className="container-form">
            <div className="header-form">
              <div className="text">Login as Customer</div>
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
          </div>
        </div>
        <div className='right'>
          <img className="signupimg" src={signinimp} alt="Sign In" />
        </div>
      </div>
    </Container>
  );
};

export default Login;
