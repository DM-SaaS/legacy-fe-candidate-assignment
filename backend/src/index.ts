import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import signatureRoutes from './routes/signature'

const app = express()
const PORT = process.env.PORT || 4000

// Security middleware
app.use(helmet())

// CORS configuration
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-frontend-domain.com'] 
    : ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true,
}))

// Body parsing middleware
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true, limit: '1mb' }))

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`)
  next()
})

// Routes
app.use('/', signatureRoutes)

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.originalUrl} not found`,
  })
})

// Error handling middleware
app.use((error: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', error)
  res.status(500).json({
    error: 'Internal Server Error',
    message: 'An unexpected error occurred',
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Web3 Message Verifier API running on port ${PORT}`)
  console.log(`📝 POST /verify-signature - Verify message signatures`)
  console.log(`❤️  GET /health - Health check`)
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`)
})

export default app
