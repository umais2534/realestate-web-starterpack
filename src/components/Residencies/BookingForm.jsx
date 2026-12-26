import React, { useState } from "react";
import axios from "axios"; // Import axios
import "./BookingForm.css";
import Header from "../Header/Header";

const BookingForm = () => {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    phone: "",
    property:"",
  });

  const [isPopupVisible, setPopupVisible] = useState(false);

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      
      const response = await axios.post("http://localhost:5000/api/bookings", userData);
      console.log("Server response:", response.data);

   
      setPopupVisible(true);

     
      setTimeout(() => setPopupVisible(false), 3000);

     
      setUserData({ name: "", email: "", phone: "" });
    } catch (error) {
      console.error("Error saving data:", error);
    }
  };

  return (
    <>
      <Header minimal />
      <div className="booking-form-wrapper">
        <div className="booking-form">
          <h2>Book Your Stay</h2>
          <p>Fill in the details below to reserve your residency with ease.</p>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={userData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={userData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={userData.phone}
                onChange={handleChange}
                required
              />
              
            </div>
            <div className="input-group">
              <input
                type="text"
                name="property"
                placeholder="Property-Name"
                value={userData.property}
                onChange={handleChange}
                required
              />
              
            </div>
            <button type="submit">Reserve Now</button>
          </form>
        </div>

        {/* Popup */}
        {isPopupVisible && (
          <div className="popup-from-top">
            <p>Data has been submitted!</p>
          </div>
        )}
      </div>
    </>
  );
};

export default BookingForm;
