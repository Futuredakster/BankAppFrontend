import axiosInstance from './axiosInstance';

export const getAllCustomers = () =>
  axiosInstance.get('/customers');

export const getCustomerById = (id) =>
  axiosInstance.get(`/customers/${id}`);

export const getCustomerByName = (name) =>
  axiosInstance.get('/customers/search', { params: { name } });

export const getAllPremiumCustomers = () =>
  axiosInstance.get('/customers/premium');

export const createCustomer = (customerData) =>
  axiosInstance.post('/customers', customerData);

export const updateCustomer = (id, customerData) =>
  axiosInstance.put(`/customers/${id}`, customerData);

export const deleteCustomer = (id) =>
  axiosInstance.delete(`/customers/${id}`);
