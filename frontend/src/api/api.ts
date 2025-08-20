import axios from 'axios';

const API_BASE = 'http://localhost:5000';

export const uploadFile = (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  return axios.post(`${API_BASE}/upload`, formData);
};

export const getFiles = () => {
  return axios.get(`${API_BASE}/files`);
};
