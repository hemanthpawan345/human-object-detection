import axios from "axios";

const API = "http://localhost:3001/api";

export const login = (data) =>
  axios.post(`${API}/auth/login`, data);

export const requestOtp = (email) =>
  axios.post(`${API}/auth/request-otp`, { email });

export const verifyOtp = (payload) =>
  axios.post(`${API}/auth/verify-otp`, payload);
