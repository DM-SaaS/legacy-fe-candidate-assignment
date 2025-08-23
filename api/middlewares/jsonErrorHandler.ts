import { Request, Response, NextFunction } from 'express';

/**
 * JSON parsing error handler middleware
 * Catches SyntaxError from malformed JSON and returns a proper 400 response
 */
export const jsonErrorHandler = (err: any, _req: Request, res: Response, next: NextFunction) => {
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({
      error: 'Invalid JSON format',
      message: 'Request body contains malformed JSON'
    });
  }
  return next(err);
};
