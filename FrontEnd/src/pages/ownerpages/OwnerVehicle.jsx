import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Slider from 'react-slick';
import Modal from 'react-modal';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../../styles/ownerstyle/ownervehicle.css';

if (document.getElementById('root')) {
  Modal.setAppElement('#root');
}

const OwnerVehicle = () => {
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({
    vehicleType: '',
    vehicleBrand: '',
    vehicleModel: '',
    regnNo: '',
    yearOfRegn: '',
    chassisNo: '',
    transmissionType: '',
    fuelType: '',
    pricePerHour: '',
    location: '',
    listunlistv: 'List',
    ownerId: '',
    images: [],
  });
  const [images, setImages] = useState([]);
  const [modalIsOpen, setModalIsOpen] = useState(false);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const token = localStorage.getItem('token');
        const owner = await axios.get('http://localhost:8080/api/v2/users/ownerProfile', { headers: { Authorization: 'Bearer ' + token } });
        const response = await axios.get('http://localhost:8080/api/vehicles');
        setVehicles(response.data.filter(vehicle => vehicle.ownerId === owner.data.emailId));
      } catch (error) {
        console.error('Error fetching vehicles:', error);
      }
    };
    fetchVehicles();
  }, []);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 900,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
  };

  const handleEdit = (vehicle) => {
    setFormData({
      id: vehicle.id,
      vehicleType: vehicle.vehicleType,
      vehicleBrand: vehicle.vehicleBrand,
      vehicleModel: vehicle.vehicleModel,
      regnNo: vehicle.regnNo,
      yearOfRegn: vehicle.yearOfRegn,
      chassisNo: vehicle.chassisNo,
      transmissionType: vehicle.transmissionType,
      fuelType: vehicle.fuelType,
      pricePerHour: vehicle.pricePerHour,
      location: vehicle.location,
      listunlistv: vehicle.listunlistv,
      ownerId: vehicle.ownerId,
      images: vehicle.images,
    });
    setImages(vehicle.images);
    setModalIsOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:8080/api/vehicles/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        alert('Vehicle deleted successfully');
        setVehicles(vehicles.filter((vehicle) => vehicle.id !== id));
      } else {
        alert('Failed to delete vehicle. Please try again.');
      }
    } catch (error) {
      console.error('Error deleting vehicle:', error);
      alert('An error occurred while deleting the vehicle. Please try again.');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const uploadedImages = files.map((file) => URL.createObjectURL(file));
    setImages(uploadedImages);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('FormData before sending:', formData);
    try {
        const response = await axios.put(`http://localhost:8080/api/vehicles/${formData.id}`, formData);
        if (response.status === 200) {
            alert('Vehicle updated successfully');
            setVehicles(vehicles.map((vehicle) => (vehicle.id === formData.id ? response.data : vehicle)));
            setModalIsOpen(false);
        } else {
            alert('Failed to update vehicle. Please try again.');
        }
    } catch (error) {
        console.error('Error updating vehicle:', error);
        alert('An error occurred while updating the vehicle. Please try again.');
    }
};

  const closeModal = () => {
    setModalIsOpen(false);
  };

  return (
    <>
      <h2 className='vehicles-title'>Your Vehicles</h2>
      <div className="container1">
        <div className="card-grid">
          {vehicles.map((vehicle) => (
            <div className="card" key={vehicle.id}>
              <div className="image-slider-container">
                <Slider {...sliderSettings}>
                  {vehicle.images.map((image, index) => (
                    <div key={index}>
                      <img src={image} alt={`Vehicle ${index}`} className="slider-image" />
                    </div>
                  ))}
                </Slider>
              </div>
              <div className="details">
                <br></br><br></br>
                <h2>{vehicle.vehicleBrand}</h2>
               <b> <p>Vehicle Code: {vehicle.vehicleCode}</p></b>
                <p>Model: {vehicle.vehicleModel}</p>
                <p>Transmission: {vehicle.transmissionType}</p>
                <p>Fuel Type: {vehicle.fuelType}</p>

              </div>
              <div className="card-buttons">
                <button className="edit-button" onClick={() => handleEdit(vehicle)}>Edit</button>
                <button className="delete-button" onClick={() => handleDelete(vehicle.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        contentLabel="Edit Vehicle"
        className="edit-modal"
        overlayClassName="edit-modal-overlay"
      >
        <h2>Edit Vehicle</h2>
        <form onSubmit={handleSubmit}>
          <div className='form-row'>
            <div className="form-group">
              <label htmlFor='vehicleType' className='form-label'>Vehicle Type</label>
              <input className='form-control' name='vehicleType' onChange={handleChange} value={formData.vehicleType} />
            </div>
            <div className="form-group">
              <label htmlFor='vehicleBrand' className='form-label'>Vehicle Brand</label>
              <input className='form-control' name='vehicleBrand' onChange={handleChange} value={formData.vehicleBrand} />
            </div>
          </div>
          <div className='form-row'>
            <div className="form-group">
              <label htmlFor='vehicleModel' className='form-label'>Vehicle Model</label>
              <input className='form-control' name='vehicleModel' onChange={handleChange} value={formData.vehicleModel} />
            </div>
            <div className="form-group">
              <label htmlFor='regnNo' className='form-label'>Regn Number</label>
              <input className='form-control' name='regnNo' onChange={handleChange} value={formData.regnNo} />
            </div>
          </div>
          <div className='form-row'>
            <div className="form-group">
              <label htmlFor='yearOfRegn' className='form-label'>Year of Registration</label>
              <input className='form-control' name='yearOfRegn' onChange={handleChange} value={formData.yearOfRegn} />
            </div>
            <div className="form-group">
              <label htmlFor='chassisNo' className='form-label'>Chassis no.</label>
              <input className='form-control' name='chassisNo' onChange={handleChange} value={formData.chassisNo} />
            </div>
          </div>
          <div className='form-row'>
            <div className="form-group">
              <div className='radio-row1'>
                <label htmlFor='transmissionType' className='form-label'>Transmission type</label>
                <div className='radiooption'>
                  <div className='one-radio'>
                    <input type='radio' name='transmissionType' value="Manual" onChange={handleChange} checked={formData.transmissionType === 'Manual'} />
                    <label htmlFor='manual'>Manual</label>
                  </div>
                  <div className='one-radio'>
                    <input type='radio' name='transmissionType' value="Automatic" onChange={handleChange} checked={formData.transmissionType === 'Automatic'} />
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
                    <input type='radio' name='fuelType' value="Petrol" onChange={handleChange} checked={formData.fuelType === 'Petrol'} />
                    <label htmlFor='petrol'>Petrol</label>
                  </div>
                  <div className='one-radio'>
                    <input type='radio' name='fuelType' value="Diesel" onChange={handleChange} checked={formData.fuelType === 'Diesel'} />
                    <label htmlFor='diesel'>Diesel</label>
                  </div>
                  {/* <div className='one-radio'>
                    <input type='radio' name='fuelType' value="Electric" onChange={handleChange} checked={formData.fuelType === 'Electric'} />
                    <label htmlFor='electric'>Electric</label>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor='pricePerhour' className='form-label'>Price per Hour</label>
            <input className='form-control' name='pricePerHour' onChange={handleChange} value={formData.pricePerHour} />
          </div>
          <div className="form-group">
            <label htmlFor='location' className='form-label'>Location</label>
            <input className='form-control' name='location' onChange={handleChange} value={formData.location} />
          </div>
          <div className="form-group">
            <label htmlFor='images' className='form-label'>Images</label>
            <input type='file' className='form-control' name='images' multiple onChange={handleImageUpload} />
            <div className="image-preview">
              {images.map((image, index) => (
                <img key={index} src={image} alt={`Preview ${index}`} className="image-thumbnail" />
              ))}
            </div>
          </div>
          <div className="form-group">
            <label htmlFor='listunlistv' className='form-label'>List/Unlist</label>
            <select name='listunlistv' className='form-control' onChange={handleChange} value={formData.listunlistv}>
              <option value="List">List</option>
              <option value="Unlist">Unlist</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor='ownerId' className='form-label'>Owner ID</label>
            <input className='form-control' name='ownerId' onChange={handleChange} value={formData.ownerId} />
          </div>
          <div className="form-group">
            <button type="submit" className="submit-button">Save</button>
            <button type="button" className="cancel-button" onClick={closeModal}>Cancel</button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default OwnerVehicle;
