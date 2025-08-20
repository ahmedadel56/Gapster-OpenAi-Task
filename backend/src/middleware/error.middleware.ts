import { Request, Response, NextFunction } from 'express';
import { AppError, ErrorFactory } from '../factories/error.factory.js';

export const errorMiddleware = (err: Error, req: Request, res: Response, next: NextFunction) => {
  // Log the error for debugging purposes
  console.error('Error occurred:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    timestamp: new Date().toISOString(),
  });

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: err.message,
      statusCode: err.statusCode,
    });
  } else {
    // For unexpected errors, we still want to send a response
    // but we also call next to allow for further error handling if needed
    const internalError = ErrorFactory.internal();
    res.status(internalError.statusCode).json({
      error: internalError.message,
      statusCode: internalError.statusCode,
    });
    next(err);
  }
};
