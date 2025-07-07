import axios from 'axios';

const API_BASE_URL = 'https://your-mockapi-url.com'; // Replace with your actual API URL

export const getConversations = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/conversations`);
    return response.data;
  } catch (error) {
    console.error('Error fetching conversations:', error);
    throw error;
  }
};

export const getUsers = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/users`);
    return response.data;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
};

export const getAnalyticsData = async (timeRange) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/analytics?range=${timeRange}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching analytics:', error);
    throw error;
  }
};

export const getBotConfig = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/config`);
    return response.data;
  } catch (error) {
    console.error('Error fetching bot config:', error);
    throw error;
  }
};

export const updateBotConfig = async (config) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/config`, config);
    return response.data;
  } catch (error) {
    console.error('Error updating bot config:', error);
    throw error;
  }
};