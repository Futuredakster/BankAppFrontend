import axiosInstance from './axiosInstance';

export const login = (credentials) =>
  axiosInstance.post('/users/login', credentials);
