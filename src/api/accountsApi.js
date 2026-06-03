import axiosInstance from './axiosInstance';

export const getAllAccounts = () =>
  axiosInstance.get('/accounts');

export const getAccountById = (id) =>
  axiosInstance.get(`/accounts/${id}`);

export const getAccountByName = (name) =>
  axiosInstance.get('/accounts/search', { params: { name } });

export const createAccount = (accountData) =>
  axiosInstance.post('/accounts', accountData);

export const updateAccount = (id, accountData) =>
  axiosInstance.put(`/accounts/${id}`, accountData);

export const deleteAccount = (id) =>
  axiosInstance.delete(`/accounts/${id}`);
