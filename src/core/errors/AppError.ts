export type ErrorCode =
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'VALIDATION_ERROR'
  | 'NETWORK_ERROR'
  | 'SERVER_ERROR'
  | 'OFFLINE_QUEUED'
  | 'UNKNOWN_ERROR';

export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly statusCode?: number;
  public readonly details?: Record<string, unknown>;

  constructor(message: string, code: ErrorCode = 'UNKNOWN_ERROR', statusCode?: number, details?: Record<string, unknown>) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
    Object.setPrototypeOf(this, AppError.prototype);
  }

  static fromAxiosError(error: any): AppError {
    if (!error.response) {
      return new AppError('Network connection issue. Operations will sync when online.', 'NETWORK_ERROR');
    }

    const status = error.response.status;
    const data = error.response.data;
    const message = data?.message || error.message || 'An unexpected server error occurred.';

    switch (status) {
      case 401:
        return new AppError(message, 'UNAUTHORIZED', 401);
      case 403:
        return new AppError(message, 'FORBIDDEN', 403);
      case 404:
        return new AppError(message, 'NOT_FOUND', 404);
      case 422:
        return new AppError(message, 'VALIDATION_ERROR', 422, data?.errors);
      default:
        return new AppError(message, 'SERVER_ERROR', status);
    }
  }
}
