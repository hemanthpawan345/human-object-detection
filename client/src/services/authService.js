import axios from "axios";

const API = process.env.REACT_APP_API_BASE_URL;

export const login = (data) =>
  axios.post(`${API}/auth/login`, data);

export const requestOtp = (email) =>
  axios.post(`${API}/auth/request-otp`, { email });

export const verifyOtp = (payload) =>
  axios.post(`${API}/auth/verify-otp`, payload);
