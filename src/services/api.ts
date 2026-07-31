import axios, { type AxiosRequestConfig } from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000',
});

api.interceptors.request.use((config) => {
  const token = window.localStorage.getItem('token');

  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isMockedAuthRoute = error.config?.url?.includes('/login') || error.config?.url?.includes('/logout');

    if (isMockedAuthRoute) {
      const mockResponse = {
        data: error.config?.url?.includes('/login')
          ? {
              token: 'mock-jwt-token',
              usuario: {
                id: 1,
                nome: 'Administrador',
                email: 'admin@admin.com',
              },
            }
          : {},
        status: 200,
        statusText: 'OK',
        headers: {},
        config: error.config as AxiosRequestConfig,
      };

      return Promise.resolve(mockResponse);
    }

    if (error.response?.status === 401) {
      window.localStorage.removeItem('token');
      window.localStorage.removeItem('usuario');
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

export default api;
