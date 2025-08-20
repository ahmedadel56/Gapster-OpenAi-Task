export class AppError extends Error {
  public statusCode: number;
  public details?: any;

  constructor(statusCode: number, message: string, details?: any) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    // Ensure the name of this error is the same as the class name
    this.name = this.constructor.name;
  }
}

export class ErrorFactory {
  /**
   * Creates a bad request error (400)
   * @param message Error message
   * @param details Additional error details
   * @returns AppError with status code 400
   */
  static badRequest(message: string = 'Bad Request', details?: any): AppError {
    return new AppError(400, message, details);
  }

  /**
   * Creates an unauthorized error (401)
   * @param message Error message
   * @param details Additional error details
   * @returns AppError with status code 401
   */
  static unauthorized(message: string = 'Unauthorized', details?: any): AppError {
    return new AppError(401, message, details);
  }

  /**
   * Creates a forbidden error (403)
   * @param message Error message
   * @param details Additional error details
   * @returns AppError with status code 403
   */
  static forbidden(message: string = 'Forbidden', details?: any): AppError {
    return new AppError(403, message, details);
  }

  /**
   * Creates a not found error (404)
   * @param message Error message
   * @param details Additional error details
   * @returns AppError with status code 404
   */
  static notFound(message: string = 'Not Found', details?: any): AppError {
    return new AppError(404, message, details);
  }

  /**
   * Creates a conflict error (409)
   * @param message Error message
   * @param details Additional error details
   * @returns AppError with status code 409
   */
  static conflict(message: string = 'Conflict', details?: any): AppError {
    return new AppError(409, message, details);
  }

  /**
   * Creates an internal server error (500)
   * @param message Error message
   * @param details Additional error details
   * @returns AppError with status code 500
   */
  static internal(message: string = 'Internal Server Error', details?: any): AppError {
    return new AppError(500, message, details);
  }

  /**
   * Creates a service unavailable error (503)
   * @param message Error message
   * @param details Additional error details
   * @returns AppError with status code 503
   */
  static serviceUnavailable(message: string = 'Service Unavailable', details?: any): AppError {
    return new AppError(503, message, details);
  }

  /**
   * Creates a network error
   * @param message Error message
   * @param details Additional error details
   * @returns AppError with status code 0 (network error)
   */
  static network(message: string = 'Network Error', details?: any): AppError {
    return new AppError(0, message, details);
  }
}