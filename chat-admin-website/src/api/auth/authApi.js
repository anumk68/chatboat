import axios from "axios";

const API_URL = "https://digirush.chat/api";

// LOGIN
const login = async ({ email, password }) => {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  return response.data; // { access_token, token_type, role, user }
};

// REGISTER
const register = async (userData) => {
  const response = await axios.post(`${API_URL}/register`, userData);
  return response.data;
};

export default {
  login,
  register,
};
