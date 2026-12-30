import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/ownerstyle/OwnerHome.css';
import heroimg from '../../assets/ownerassets/assets2/herocar.png';

const OwnerHome = () => {
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({
    vehicleType: '',
    vehicleBrand: '',
    vehicleModel: '',
    regnNo: '',
    yearOfRegn: '',
    chassisNo: '',
    transmissionType: '',
    fuelType: '',
    location: '',
    images: [],
    listunlistv: '',
    ownerId: '',
    pricePerHour: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchOwnerId = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/v2/users/ownerProfile', {
          method: 'GET',
          headers: {
            'Authorization': 'Bearer ' + token,
            'Content-Type': 'application/json',
          },
        });
        if (response.ok) {
          const data = await response.json();
          setFormData((prevFormData) => ({
            ...prevFormData,
            ownerId: data.emailId,
          }));
        } else {
          navigate('/loginowner');
        }
      } catch (error) {
        console.error('Error:', error);
        navigate('/loginowner');
      }
    };

    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/ownerlogin');
    } else {
      fetchOwnerId();
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageUpload = (event) => {
    const files = event.target.files;
    const imageList = [];

    if (files.length) {
      [...files].forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          imageList.push(reader.result);
          if (imageList.length === files.length) {
            setImages((prevImages) => [...prevImages, ...imageList]);
            setFormData((prevFormData) => ({
              ...prevFormData,
              images: [...prevFormData.images, ...imageList],
            }));
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Add form validation
    for (const [key, value] of Object.entries(formData)) {
      if (!value && key !== 'images') {
        alert(`Please enter ${key}`);
        return;
      }
    }

    try {
      const response = await fetch('http://localhost:8080/api/vehicles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        alert('Vehicle added successfully!');
        setFormData(prev => ({
          vehicleType: '',
          vehicleBrand: '',
          vehicleModel: '',
          regnNo: '',
          yearOfRegn: '',
          chassisNo: '',
          transmissionType: '',
          fuelType: '',
          location: '',
          images: [],
          listunlistv: '',
          ownerId: prev.ownerId,
          pricePerHour: ''
        }));
        setImages([]);
      } else {
        alert('Failed to add vehicle. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred while adding the vehicle. Please try again.');
    }
  };

  return (
    <div className='herosection'>
      <div className='heroleft'>
        <div className='addvehicle-form'>
          <form onSubmit={handleSubmit}>
            {/* Form content */}
            <div className='form-row'>
              <div className="form-group">
                <label htmlFor='vehicleType' className='form-label'>Vehicle Type</label>
                <select name='vehicleType' className='form-control' id='vehicleType' onChange={handleChange} value={formData.vehicleType} required>
                  <option value="">---select---</option>
                  <option value="Car">Car</option>
                  <option value="Bike">Bike</option>
                  <option value="Scooty">Scooty</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor='vehicleBrand' className='form-label'>Vehicle Brand</label>
                <input className='form-control' name='vehicleBrand' onChange={handleChange} value={formData.vehicleBrand} required />
              </div>
            </div>
            <div className='form-row'>
              <div className="form-group">
                <label htmlFor='vehicleModel' className='form-label'>Vehicle Model</label>
                <input className='form-control' name='vehicleModel' onChange={handleChange} value={formData.vehicleModel} required />
              </div>
              <div className="form-group">
                <label htmlFor='regnNo' className='form-label'>Regn Number</label>
                <input className='form-control' name='regnNo' onChange={handleChange} value={formData.regnNo} required />
              </div>
            </div>
            <div className='form-row'>
              <div className="form-group">
                <label htmlFor='yearOfRegn' className='form-label'>Year of Registration</label>
                <input className='form-control' name='yearOfRegn' onChange={handleChange} value={formData.yearOfRegn} required />
              </div>
              <div className="form-group">
                <label htmlFor='chassisNo' className='form-label'>Chassis no.</label>
                <input className='form-control' name='chassisNo' onChange={handleChange} value={formData.chassisNo} required />
              </div>
            </div>
            <div className='form-row'>
              <div className="form-group">
                <div className='radio-row1'>
                  <label htmlFor='transmissionType' className='form-label'>Transmission type</label>
                  <div className='radiooption'>
                    <div className='one-radio'>
                      <input type='radio' name='transmissionType' value="Manual" onChange={handleChange} checked={formData.transmissionType === 'Manual'} required />
                      <label htmlFor='manual'>Manual</label>
                    </div>
                    <div className='one-radio'>
                      <input type='radio' name='transmissionType' value="Automatic" onChange={handleChange} checked={formData.transmissionType === 'Automatic'} required />
                      <label htmlFor='automatic'>Automatic</label>
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <div className='radio-row2'>
                  <label htmlFor='fuelType' className='form-label'>Fuel Type</label>
                  <div className='radiooption'>
                    <div className='one-radio'>
                      <input type='radio' name='fuelType' value="Petrol" onChange={handleChange} checked={formData.fuelType === 'Petrol'} required />
                      <label htmlFor='petrol'>Petrol</label>
                    </div>
                    <div className='one-radio'>
                      <input type='radio' name='fuelType' value="Diesel" onChange={handleChange} checked={formData.fuelType === 'Diesel'} required />
                      <label htmlFor='diesel'>Diesel</label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className='form-row'>
              <div className="form-group">
                <label htmlFor='pricePerHour' className='form-label'>Price Per Hour</label>
                <input className='form-control' placeholder='Price in INR' name='pricePerHour' onChange={handleChange} value={formData.pricePerHour} required />
              </div>
              <div className="form-group">
                <label htmlFor='location' className='form-label'>Pick-up Location</label>
                <input className='form-control' name='location' onChange={handleChange} value={formData.location} required />
              </div>
            </div>
            <div className='form-row'>
              <div className='form-group'>
                <label htmlFor='listunlist' className='form-label'>List/Un-List Vehicle</label>
                <select name='listunlistv' className='form-control' id='listunlistid' onChange={handleChange} value={formData.listunlistv} required>
                  <option value="">---select---</option>
                  <option value="List">List</option>
                  <option value="Unlist">Unlist</option>
                </select>
              </div>
              <div className='form-group'>
                <label htmlFor='ownerId' className='form-label'>Owner ID</label>
                <input className='form-control' name='ownerId' onChange={handleChange} value={formData.ownerId} readOnly />
              </div>
            </div>
            <div className='form-row'>
              <div className='form-group'>
                <label htmlFor='image' className='form-label'>Upload Image</label><br></br>
                <input type="file" multiple accept="image/*" onChange={handleImageUpload} required />
                <div className="image-preview">
                  {images.map((image, index) => (
                    <img key={index} src={image} alt={`Vehicle ${index}`} />
                  ))}
                </div>
              </div>
            </div>
            <div className='form-row'>
              <div className='form-group'>
                <button type="submit" className="submit-form">Add Vehicle</button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <div className='heroright'>
        <img className="herocarimg" src={heroimg} alt='carimage' />
      </div>
    </div>
  );
};

export default OwnerHome;
