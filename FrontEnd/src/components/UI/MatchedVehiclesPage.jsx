import React, { useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import Slider from 'react-slick';
import "../../styles/Vehicle.css";
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import axios from 'axios';

const MatchedVehiclesPage = () => {
  const location = useLocation();
  const [vehicles, setVehicles] = useState((location.state?.vehicles || []).map(vehicle => ({ ...vehicle, images: Array.isArray(vehicle.images) ? vehicle.images : [] })));
  const [sortBy, setSortBy] = useState('');
  const navigate = useNavigate();

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
  };

  const handleBookingClick = (vehicle) => {
    navigate('/booking', { state: { vehicle } });
  };

  const handleFilterChange = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/v1/filter', {
        params: {
          sortBy
        }
      });
      setVehicles(response.data);
    } catch (error) {
      console.error('There was an error filtering the vehicles!', error);
    }
  };

  return (
    <div className="container1">
      <h2 className="vehicles-title">Matched Vehicles</h2>

      <div className="filter-container">
        <select onChange={(e) => setSortBy(e.target.value)} value={sortBy}>
          <option value="">Sort by</option>
          <option value="lowToHigh">Price: Low to High</option>
          <option value="highToLow">Price: High to Low</option>
        </select>

        <button onClick={handleFilterChange}>Filter</button>
      </div>

      <div className="card-grid">
        {vehicles.map((vehicle) => (
          <div key={vehicle.id} className="card">
            <h2>{vehicle.vehicleBrand}</h2>
            <p>{vehicle.vehicleModel}</p>
            <div className="image-slider-container">
              <Slider {...sliderSettings}>
                {vehicle.images.map((image, index) => (
                  <div key={index}>
                    <img src={image} alt={`Vehicle ${index}`} />
                  </div>
                ))}
              </Slider><br></br>
            </div>
            <div className="details">
              <p>Vehicle Code: <b>{vehicle.vehicleCode}</b></p>
              <p>Regn No: {vehicle.regnNo}</p>
              <p>Year of Registration: {vehicle.yearOfRegn}</p>
              <b><p>Location: {vehicle.location}</p></b>
              <p><b>Price Per Hour-Rs: {vehicle.pricePerHour}</b></p>
            </div>
            <div className="card-buttons">
              <button className="edit-button" onClick={() => handleBookingClick(vehicle)}>BOOK</button>
              <Link
                to={{
                  pathname: `/details/${vehicle.id}`,
                  state: { vehicle }
                }}
                className="delete-button"
              >
                VIEW DETAILS
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MatchedVehiclesPage;
