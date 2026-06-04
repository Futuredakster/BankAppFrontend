import axios from 'axios';

const productionApiOrigin = 'https://bankappapi.onrender.com';
const localApiOrigin = 'https://localhost:7239';

const configuredApiBaseUrl = process.env.REACT_APP_API_BASE_URL?.trim();
const fallbackOrigin = process.env.NODE_ENV === 'production' ? productionApiOrigin : localApiOrigin;
const normalizedBase = (configuredApiBaseUrl || fallbackOrigin).replace(/\/+$/, '');
const apiBaseUrl = normalizedBase.endsWith('/api') ? normalizedBase : `${normalizedBase}/api`;

const axiosInstance = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosInstance;
