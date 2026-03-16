import React, { useState } from 'react'
import { useDispatch } from "react-redux";
import { addUser } from '../redux/HotelSlice';
import axios from 'axios'; //for backend
// import { bookings } from './Bockingdetails';
// import { loadBookingsFromRedux } from "./Bockingdetails";

import { useLocation } from "react-router-dom";



const Form = () => {

  const location = useLocation();

  const hotelId = location.state?.hotelId;
  const hotelName = location.state?.hotelName;



  const [formData, setFormData] = useState({
    name: "",
    email: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
    roomType: "standard",
    requests: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try{
      const response = await axios.post( //for.....
         "http://localhost:3000/api/costomer",
      {
         name: formData.name,
      email: formData.email,
      checkin_date: formData.checkIn,
      checkout_date: formData.checkOut,
      number_of_guest: formData.guests,
      room_type: formData.roomType,
      special_request: formData.requests,

        hotel_id: hotelId,
    hotel_name: hotelName

      }

      )
    console.log("Booking Details:", formData);
    alert("Your booking request has been submitted!");
    setFormData({
       name: "",
    email: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
    roomType: "standard",
    requests: "",
    });
  }catch(error) //...backend
  {
    console.error(error);
    alert("error submitting bocking") 

  }
     }
 
  return (

  <div className="hotel-form-container">
      <h2>Hotel Booking Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
        />

        <label>Check-in Date</label>
        <input
          type="date"
          name="checkIn"
          value={formData.checkIn}
          onChange={handleChange}
          required
        />

        <label>Check-out Date</label>
        <input
          type="date"
          name="checkOut"
          value={formData.checkOut}
          onChange={handleChange}
          required
        />

        <label>Number of Guests</label>
        <input
          type="number"
          name="guests"
          min="1"
          max="10"
          value={formData.guests}
          onChange={handleChange}
          required
        />

        <label>Room Type</label>
        <select
          name="roomType"
          value={formData.roomType}
          onChange={handleChange}
          required
        >
          <option value="standard">Standard</option>
          <option value="deluxe">Deluxe</option>
          <option value="suite">Suite</option>
        </select>

        <label>Special Requests</label>
        <textarea
          name="requests"
          value={formData.requests}
          onChange={handleChange}
          placeholder="Any special requests?"
          rows="4"
        ></textarea>

        <button type="submit">Book Now</button>
      </form>
    </div>
  );
};


  

export default Form;



