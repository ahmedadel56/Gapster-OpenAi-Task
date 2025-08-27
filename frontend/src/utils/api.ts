import { AppError, ErrorFactory } from './errorFactory';

const API_BASE_URL = 'http://localhost:3001/api';

// Helper function to handle API errors
export const handleApiError = async (error: any, response?: Response): Promise<AppError> => {
  if (!response) {
    return ErrorFactory.network('Network error: Unable to reach the server. Please check that the backend server is running on port 3001.');
  }

  let errorData;
  try {
    errorData = await response.json();
  } catch (e) {
    errorData = { message: response.statusText };
  }

  const message = errorData?.error || errorData?.message || 'An error occurred';

  switch (response.status) {
    case 400:
      return ErrorFactory.badRequest(message, errorData);
    case 401:
      return ErrorFactory.unauthorized(message, errorData);
    case 403:
      return ErrorFactory.forbidden(message, errorData);
    case 404:
      return ErrorFactory.notFound(message, errorData);
    case 409:
      return ErrorFactory.conflict(message, errorData);
    case 500:
      return ErrorFactory.internal(message, errorData);
    case 503:
      return ErrorFactory.serviceUnavailable(message, errorData);
    default:
      return ErrorFactory.internal(`Server error (${response.status})`, errorData);
  }
};

// Generic API request function
export const apiRequest = async <T>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  url: string,
  data?: any
): Promise<T> => {
  const fullUrl = `${API_BASE_URL}${url}`;
  const headers = {
    'Content-Type': 'application/json',
  };

  try {
    const response = await fetch(fullUrl, {
      method,
      headers,
      body: data ? JSON.stringify(data) : undefined,
    });

    if (!response.ok) {
      throw await handleApiError(null, response);
    }

    // Handle cases where the response body is empty
    const text = await response.text();
    return text ? JSON.parse(text) : ({} as T);

  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }
    throw await handleApiError(error);
  }
};

// Specific API methods
export const apiGet = <T>(url: string): Promise<T> =>
  apiRequest<T>('GET', url, undefined);

export const apiPost = <T>(url: string, data?: any): Promise<T> =>
  apiRequest<T>('POST', url, data);

export const apiPut = <T>(url: string, data?: any): Promise<T> =>
  apiRequest<T>('PUT', url, data);

export const apiDelete = <T>(url: string): Promise<T> =>
  apiRequest<T>('DELETE', url, undefined);

export const getTodos = async (rawTodos: string) => {
  return apiPost('/todos', { rawTodos });
};
