import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../../styles/ownerstyle/ownervehicle.css';

const OwnerVehicleupdate = () => {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/vehicles');
        setVehicles(response.data);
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
    autoplaySpeed: 5000, // Delay of 5 seconds
    arrows: false
  };

  const handleEdit = (id) => {
    // Implement edit functionality here
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:8080/api/vehicles/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        alert('Vehicle deleted successfully');
        setVehicles(vehicles.filter(vehicle => vehicle.id !== id));
      } else {
        alert('Failed to delete vehicle. Please try again.');
      }
    } catch (error) {
      console.error('Error deleting vehicle:', error);
      alert('An error occurred while deleting the vehicle. Please try again.');
    }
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
                <h2>{vehicle.vehicleBrand}</h2>
                <p>Model: {vehicle.vehicleModel}</p>
                <p>Transmission: {vehicle.transmissionType}</p>
                <p>Fuel Type: {vehicle.fuelType}</p>
              </div>
              <div className="card-buttons">
                <button className="edit-button" onClick={() => handleEdit(vehicle.id)}>Edit</button>
                <button className="delete-button" onClick={() => handleDelete(vehicle.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default OwnerVehicleupdate;
