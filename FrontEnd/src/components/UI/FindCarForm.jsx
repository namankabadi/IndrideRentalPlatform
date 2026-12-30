import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/find-car-form.css";
import { Form, FormGroup } from "reactstrap";
import axios from "axios";

const FindCarForm = () => {
  const [formData, setFormData] = useState({
    pickupLocation: "",
    pickupDate: "",
    pickupTime: "",
    dropoffDate: "",
    dropoffTime: "",
    vehicleType: ""
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // Clear validation error when user starts typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isValid = validateForm();
    if (isValid) {
      try {
        const response = await axios.post("http://localhost:8080/api/v1/search", formData);
        console.log(response.data);
        navigate("/matched-vehicles", { state: { vehicles: response.data } });
      } catch (error) {
        console.error("There was an error finding the vehicle!", error);
      }
    }
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {};

    // Add validation logic here for each field
    if (!formData.pickupLocation) {
      newErrors.pickupLocation = "Pick-up location is required";
      valid = false;
    }

    // Validate pickup date and time
    const pickupDateTime = new Date(formData.pickupDate + "T" + formData.pickupTime);
    const currentDateTime = new Date();
    if (!formData.pickupDate || !formData.pickupTime || pickupDateTime <= currentDateTime) {
      newErrors.pickupDateTime = "Invalid pickup date or time";
      valid = false;
    }

    // Validate dropoff date and time
    const dropoffDateTime = new Date(formData.dropoffDate + "T" + formData.dropoffTime);
    if (!formData.dropoffDate || !formData.dropoffTime || dropoffDateTime <= pickupDateTime) {
      newErrors.dropoffDateTime = "Invalid dropoff date or time";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  return (
    <Form className="form" onSubmit={handleSubmit}>
      <div className="d-flex align-items-center justify-content-between flex-wrap">
        <FormGroup className="form__group">
          <input
            type="text"
            placeholder="Pick-up location"
            name="pickupLocation"
            value={formData.pickupLocation}
            onChange={handleChange}
            required
          />
          {errors.pickupLocation && <span className="error-message">{errors.pickupLocation}</span>}
        </FormGroup>

        <FormGroup className="form__group">
          <input
            className="pick-up__date"
            type="date"
            name="pickupDate"
            value={formData.pickupDate}
            onChange={handleChange}
            required
          />
          {errors.pickupDateTime && <span className="error-message">{errors.pickupDateTime}</span>}
        </FormGroup>

        <FormGroup className="form__group">
          <input
            className="journey__time"
            type="time"
            name="pickupTime"
            value={formData.pickupTime}
            onChange={handleChange}
            required
          />
          {errors.pickupDateTime && <span className="error-message">{errors.pickupDateTime}</span>}
        </FormGroup>

        <FormGroup className="form__group">
          <input
            className="dropp-off__date"
            type="date"
            name="dropoffDate"
            value={formData.dropoffDate}
            onChange={handleChange}
            required
          />
          {errors.dropoffDateTime && <span className="error-message">{errors.dropoffDateTime}</span>}
        </FormGroup>

        <FormGroup className="form__group">
          <input
            className="Drop-off__time"
            type="time"
            name="dropoffTime"
            value={formData.dropoffTime}
            onChange={handleChange}
            required
          />
          {errors.dropoffDateTime && <span className="error-message">{errors.dropoffDateTime}</span>}
        </FormGroup>

        <FormGroup className="select__group">
          <select
            name="vehicleType"
            value={formData.vehicleType}
            onChange={handleChange}
            required
          >
            <option value="">Choose Type</option>
            <option value="car">Car</option>
            <option value="bike">Bike</option>
            <option value="scooty">Scooty</option>
          </select>
        </FormGroup>

        <FormGroup className="form__group">
          <button type="submit" className="btn find__car-btn">Find Vehicle</button>
        </FormGroup>
      </div>
    </Form>
  );
};

export default FindCarForm;
