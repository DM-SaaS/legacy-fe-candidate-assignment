import React, { FormEventHandler, useState } from 'react'
import { useDynamicContext, useConnectWithOtp } from '@dynamic-labs/sdk-react-core'
import { useAuth } from '../hooks/useAuth'
import { LogIn, LogOut, Wallet } from 'lucide-react'

export const AuthSection: React.FC = () => {
  const { user, handleLogOut } = useDynamicContext()
  const { connectWithEmail, verifyOneTimePassword } = useConnectWithOtp();
  const {isAuthenticated, walletAddress, isLoading, logout } = useAuth()
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [isLoggingIn, setIsLoggingIn] = useState(false)
  const [isVerifying, setVerifying] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return

    setIsLoggingIn(true)
    try {
      await connectWithEmail(email)
    } catch (error) {
      console.error('Login error:', error)
    } finally {
      setIsLoggingIn(false)
    }
  }

  const onSubmitOtpHandler: FormEventHandler<HTMLFormElement> = async (
    event,
  ) => {
    event.preventDefault();
    if (!otp.trim()) return
    
    setVerifying(true)
    try {

      await verifyOneTimePassword(otp);
    } catch (error) {
      console.error('Verify error:', error)
    } finally {
      setVerifying(false)
    }
  };

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  if (isLoading) {
    return (
      <div className="auth-section">
        <div className="loading">Loading...</div>
      </div>
    )
  }

  if (isAuthenticated && walletAddress) {
    return (
      <div className="auth-section">
        <h2>Connected Wallet</h2>
        <div className="wallet-info">
          <Wallet size={20} />
          <div className="wallet-address">{walletAddress}</div>
        </div>
        <button onClick={handleLogout} className="btn btn-secondary">
          <LogOut size={16} />
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <div className="auth-section">
      <h2>Connect Wallet</h2>
      <p>Sign in with your email to create or restore your embedded wallet</p>

      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            disabled={isLoggingIn}
          />
        </div>

        <button
          type="submit"
          className="btn"
          disabled={isLoggingIn || !email.trim()}
        >
          <LogIn size={16} />
          {isLoggingIn ? 'Connecting...' : 'Connect Wallet'}
        </button>
      </form>

      <form key="otp-form" onSubmit={onSubmitOtpHandler} style={{ marginTop: '20px' }}>
        <div className="form-group">
          <label htmlFor="otp">One-Time Passcode (OTP)</label>
          <input
            type="text"
            id="otp"
            name="otp"
            placeholder="Enter OTP"
            required
            disabled={isVerifying}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="btn"
          disabled={isVerifying}
        >
          {isVerifying ? 'Verifying...' : 'Submit OTP'}
        </button>
      </form>
    </div>
  )
}
