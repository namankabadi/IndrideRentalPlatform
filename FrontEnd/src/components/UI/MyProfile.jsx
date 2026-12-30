import React, { useEffect, useState } from 'react';
import { Container } from 'reactstrap';
import axios from 'axios';
import icon from '../../assets/all-images/icon.png'
const MyProfile = () => {
  const [profile, setProfile] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobileNumber: ''
  });

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token'); // Assuming the token is stored in localStorage
      try {
        const response = await axios.get('http://localhost:8080/api/v1/users/customerProfile', {
          headers: {
            'Authorization': 'Bearer ' + token
          }
        });
        setProfile({
          firstName: response.data.firstName,
          lastName: response.data.lastName,
          email: response.data.emailId,
          mobileNumber: response.data.phNo
        });
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile({
      ...profile,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.put('http://localhost:8080/api/v1/users/customerProfile', profile, {
        headers: {
          'Authorization': 'Bearer ' + token
        }
      });
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  return (
    <Container className='updateprofilecontainer'>
      <div className="updateprofile">
        <div className="container-form">
        <hr></hr>
          <div className="header-form">
          <hr></hr><img src={icon} alt="" className="w-100" />
            <div className="text" style={{display:'flex',textAlign:'center'}}>Profile</div>
            <div className="underline"></div><hr></hr>
          </div>
          <div className="inputs-form">
            <div className="input-form">
              <input
                type='text'
                name='firstName'
                placeholder='First Name'
                value={profile.firstName}
                onChange={handleChange}
              />
            </div>
            <div className="input-form">
              <input
                type='text'
                name='lastName'
                placeholder='Last Name'
                value={profile.lastName}
                onChange={handleChange}
              />
            </div>
            <div className="input-form">
              <input
                type='email'
                name='email'
                placeholder='Email'
                value={profile.email}
                readOnly
              />
            </div>
            <div className="input-form">
              <input
                type='text'
                name='mobileNumber'
                placeholder='Mobile Number'
                value={profile.mobileNumber}
                onChange={handleChange}
              />
            </div><hr></hr>
          </div><br></br>
          <div className="submit-container">
            <button type="button" className='submit' onClick={handleSubmit}>Update</button>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default MyProfile;
