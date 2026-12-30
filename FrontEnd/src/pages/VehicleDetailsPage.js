import React, { Fragment, useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { useNavigate } from 'react-router-dom';

const VehicleDetailsPage = () => {
  const location = useLocation();
  const { vehicleId } = useParams();
  const [vehicle, setVehicle] = useState(location.state?.vehicle || null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!vehicle) {
      // Fetch vehicle data based on vehicleId
      const fetchVehicle = async () => {
        const response = await fetch(`http://localhost:8080/api/vehicles/${vehicleId}`);
        const data = await response.json();
        setVehicle(data);
      };

      fetchVehicle();
    }
  }, [vehicle, vehicleId]);

  if (!vehicle) {
    return <div>Loading...</div>;
  }

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const handleBookingClick = () => {
    navigate('/booking', { state: { vehicle } });
  };

  return (
    <Fragment>
      <div className="container1" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <div className="card" style={{
          background: '#fff',
          borderRadius: '10px',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          padding: '20px', // Increase padding for better spacing
          maxWidth: '600px', // Adjust card width
          width: '100%',
          textAlign: 'center', // Center align content inside the card
          transition: 'transform 0.2s, box-shadow 0.2s',
          borderTop: '5px solid rgb(4, 59, 73)',
          marginTop: '20px', // Add space above the card
          marginBottom: '20px', // Add space below the card
        }}>
          <h2 className="vehicles-title" style={{ marginTop: '30px', marginBottom: '0', color: 'rgb(87, 87, 180)' }}>{vehicle.vehicleBrand} {vehicle.vehicleModel}</h2>
          <hr style={{ margin: '10px auto' }} />
          <div className="image-slider-container" style={{ width: '100%', marginBottom: '20px' }}>
            <Slider {...sliderSettings}>
              {vehicle.images.map((image, index) => (
                <div key={index}>
                  <img src={image} alt={`Vehicle ${index}`} className="slider-image" style={{
                    width: '100%',
                    height: 'auto',
                    borderRadius: '5px'
                  }} />
                </div>
              ))}
            </Slider>
          </div>
          <div className="details" style={{ marginBottom: '20px', textAlign: 'left' }}>
            <p>Vehicle Code: <b>{vehicle.vehicleCode}</b></p>
            <p>Regn No: {vehicle.regnNo}</p>
            <p>Year of Registration: {vehicle.yearOfRegn}</p>
            <p><b>Location: {vehicle.location}</b></p>
            <p><b>Price Per Hour-Rs: {vehicle.pricePerHour}</b></p>
            <p>Description: This is a great vehicle with excellent features and performance.</p> {/* Static description */}
          </div>
          <hr style={{ margin: '10px auto' }} />
          <div className="card-buttons" style={{ display: 'flex', justifyContent: 'center', padding: '10px 16px' }}>
            <button className="edit-button" onClick={handleBookingClick} style={{
              backgroundColor: '#043b49',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              padding: '8px 12px',
              cursor: 'pointer',
              margin: '0 5px',
              transition: 'background-color 0.3s',
              flex: '1'
            }}>BOOK</button>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default VehicleDetailsPage;
