import axios from "axios";

const BASE_URL = "http://localhost:3000/api/costomer"; 

// GET all bookings
export const fetchBookingsAPI = async () => {
  const response = await axios.get(BASE_URL);
  return response.data;
};

// ADD booking
export const addBookingAPI = async (bookingData) => {
  const response = await axios.post(BASE_URL, bookingData);
  return response.data;
};

// GET single booking
export const getBookingAPI = async (id) => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};

// DELETE booking
export const deleteBookingAPI = async (id) => {
  const response = await axios.delete(`${BASE_URL}/${id}`);
  return response.data;
};

// UPDATE booking
export const updateBookingAPI = async (id, data) => {
  const response = await axios.put(`${BASE_URL}/${id}`, data);
  return response.data;
};

// SIGNUP
export const signupAPI = async (data) => {
  const response = await axios.post(`${BASE_URL}/signup`, data);
  return response.data;
};

// LOGIN
export const loginAPI = async (data) => {
  const response = await axios.post(`${BASE_URL}/login`, data);
  return response.data;
};