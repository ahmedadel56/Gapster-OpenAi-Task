import axios, { AxiosResponse } from 'axios';
import { AppError, ErrorFactory } from './errorFactory';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: 'http://localhost:3001/api',
  timeout: 10000,
});

// Helper function to handle API errors
export const handleApiError = (error: any): AppError => {
  // Network error
  if (!error.response) {
    return ErrorFactory.network('Network error - please check your connection');
  }

  const { status, data } = error.response;

  // Use server-provided error message if available
  const message = data?.error || data?.message || 'An error occurred';

  switch (status) {
    case 400:
      return ErrorFactory.badRequest(message, data);
    case 401:
      return ErrorFactory.unauthorized(message, data);
    case 403:
      return ErrorFactory.forbidden(message, data);
    case 404:
      return ErrorFactory.notFound(message, data);
    case 409:
      return ErrorFactory.conflict(message, data);
    case 500:
      return ErrorFactory.internal(message, data);
    case 503:
      return ErrorFactory.serviceUnavailable(message, data);
    default:
      return ErrorFactory.internal(`Server error (${status})`, data);
  }
};

// Generic API request function
export const apiRequest = async <T>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  url: string,
  data?: any,
  config?: any
): Promise<T> => {
  try {
    const response: AxiosResponse<T> = await apiClient({
      method,
      url,
      data,
      ...config,
    });
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

// Specific API methods
export const apiGet = <T>(url: string, config?: any): Promise<T> =>
  apiRequest<T>('GET', url, undefined, config);

export const apiPost = <T>(url: string, data?: any, config?: any): Promise<T> =>
  apiRequest<T>('POST', url, data, config);

export const apiPut = <T>(url: string, data?: any, config?: any): Promise<T> =>
  apiRequest<T>('PUT', url, data, config);

export const apiDelete = <T>(url: string, config?: any): Promise<T> =>
  apiRequest<T>('DELETE', url, undefined, config);