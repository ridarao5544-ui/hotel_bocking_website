import axios from "axios";

const BASE_URL = "http://localhost:3000/api/user";

export const loginAPI = async (userData) => {
  const response = await axios.post(`${BASE_URL}/login`, userData);
  return response.data;
};

export const signupAPI = async (userData) => {
  const response = await axios.post(`${BASE_URL}/signup`, userData);
  return response.data;
};