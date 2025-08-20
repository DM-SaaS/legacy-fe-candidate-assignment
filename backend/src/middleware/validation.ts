import { Request, Response, NextFunction } from 'express'
import { SignatureVerificationRequest } from '../types'

export const validateSignatureRequest = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { message, signature } = req.body as SignatureVerificationRequest

  // Check if required fields are present
  if (!message || !signature) {
    res.status(400).json({
      error: 'Bad Request',
      message: 'Message and signature are required',
    })
    return
  }

  // Check if fields are strings
  if (typeof message !== 'string' || typeof signature !== 'string') {
    res.status(400).json({
      error: 'Bad Request',
      message: 'Message and signature must be strings',
    })
    return
  }

  // Check if message is not empty
  if (message.trim().length === 0) {
    res.status(400).json({
      error: 'Bad Request',
      message: 'Message cannot be empty',
    })
    return
  }

  // Check if signature has valid format (basic hex check)
  if (!signature.startsWith('0x') || signature.length !== 132) {
    res.status(400).json({
      error: 'Bad Request',
      message: 'Invalid signature format',
    })
    return
  }

  next()
}

export const validateContentType = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (req.method === 'POST' && !req.is('application/json')) {
    res.status(415).json({
      error: 'Unsupported Media Type',
      message: 'Content-Type must be application/json',
    })
    return
  }

  next()
}

export const validateSignMessageRequest = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { message } = req.body as { message?: unknown }
  if (typeof message !== 'string' || message.trim().length === 0) {
    res.status(400).json({
      error: 'Bad Request',
      message: 'Message must be a non-empty string',
    })
    return
  }
  next()
}
