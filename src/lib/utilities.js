import { NextResponse } from 'next/server';

/**
 * Custom error class carrying an HTTP status code for API route handlers.
 */
export class ApiError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
  }
}

/**
 * Formats API errors into a consistent JSON response matching the
 * original Express errorHandler middleware.
 * @param {Error} err - Thrown error instance.
 * @returns {NextResponse} JSON error response.
 */
export function handleApiError(err) {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Mongoose duplicate key (unique constraint violated)
  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue)[0];
    message = `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`;
  }

  // Mongoose validation errors
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
  }

  return NextResponse.json(
    {
      success: false,
      message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    },
    { status: statusCode }
  );
}
