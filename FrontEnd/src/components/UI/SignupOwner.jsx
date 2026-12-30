import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container } from 'reactstrap';
import axios from 'axios';
import '../../styles/signupowner.css';
import signinimp from '../../assets/loginSignup-assets/signin.svg';

const SignupOwner = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    // Check if passwords match
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      const response = await axios.post('http://localhost:8080/api/v2/users/ownerregister', {
        emailId: email, // Ensure it matches emailId
        firstName,
        lastName,
        phNo: mobileNumber,
        password,
        conPass: confirmPassword
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 201) {
        // Signup successful, navigate to login page
        navigate('/loginowner');
      } else {
        setError(response.data.message || 'Signup failed');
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
              <div className="text">Sign Up</div>
              <div className="underline"></div>
            </div>
            <div className="inputs-form">
              <div className="input-form">
                <input
                  type='text'
                  name='firstName'
                  placeholder='First Name'
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <div className="input-form">
                <input
                  type='text'
                  name='lastName'
                  placeholder='Last Name'
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
              <div className="input-form">
                <input
                  type='email'
                  name='email'
                  placeholder='Email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="input-form">
                <input
                  type='text'
                  name='mobileNumber'
                  placeholder='Mobile Number'
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                />
              </div>
              <div className="input-form">
                <input
                  type='password'
                  name='password'
                  placeholder='Password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="input-form">
                <input
                  type='password'
                  name='confirmPassword'
                  placeholder='Confirm Password'
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>
            {error && <div className="error-message">{error}</div>}
            <div className="submit-container">
              <button className='submit' onClick={handleSignup}>Sign Up</button>
            </div>
            <div className="new-user-message">
              <p>Already Have an Account..? <Link to='/loginowner'>Login here</Link></p>
            </div>
          </div>
        </div>
        <div className='right'>
          <img className="signupimg" src={signinimp} alt="Sign Up" />
        </div>
      </div>
    </Container>
  );
};

export default SignupOwner;
