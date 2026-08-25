import axios from 'axios';

export const api = axios.create({
  baseURL: '/api/v1',
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // You can handle global errors here like token expiration, redirects, etc.
    return Promise.reject(error);
  }
);
