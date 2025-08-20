import React, { useState } from 'react'
import { useBackendSignVerify } from '../hooks/useBackendSignVerify'
import { useAuth } from '../hooks/useAuth'
import { CheckCircle, AlertCircle } from 'lucide-react'
import { useMessageSigning } from '../hooks/useMessageSigning'
import { useMessageHistory } from '../hooks/useMessageHistory'

export const MessageSection: React.FC = () => {
  const { isAuthenticated } = useAuth()
  const { signAndVerify, isProcessing, error } = useBackendSignVerify()
  const { signMessage, isSigning } = useMessageSigning();
  const { addToHistory } = useMessageHistory()

  const [message, setMessage] = useState('')
  const [signature, setSignature] = useState('')
  const [verificationResult, setVerificationResult] = useState<any>(null)
  const [successMessage, setSuccessMessage] = useState('')

  const handleSignAndVerify = async () => {
    if (!message.trim()) return

    const value = await signMessage(message);
    setSignature(value ?? '');

    const result = await signAndVerify(message, value ?? '')
    if (result) {
      setVerificationResult(result)
      setSuccessMessage('Signed & verified successfully!')
      addToHistory(message, value ?? '', result);
    }
  }

  const handleClearForm = () => {
    setMessage('')
    setSignature('')
    setVerificationResult(null)
    setSuccessMessage('')
  }

  if (!isAuthenticated) {
    return (
      <div className="message-section">
        <h2>Sign & Verify Message</h2>
        <p>Please connect your wallet first.</p>
      </div>
    )
  }

  return (
    <div className="message-section">
      <h2>Sign & Verify Message</h2>

      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Enter a message..."
          disabled={isSigning || isProcessing}
        />
      </div>

      <div className="btn-group">
        <button
          onClick={handleSignAndVerify}
          className="btn"
          disabled={isSigning || isProcessing || !message.trim()}
        >
          {isProcessing || isSigning ? 'Processing...' : 'Sign & Verify'}
        </button>

        <button
          onClick={handleClearForm}
          className="btn btn-secondary"
          disabled={isSigning || isProcessing}
        >
          Clear
        </button>
      </div>

      {error && (
        <div className="error">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {successMessage && (
        <div className="success">
          <CheckCircle size={16} />
          {successMessage}
        </div>
      )}

      {signature && (
        <div className="form-group">
          <label>Signature</label>
          <textarea
            value={signature}
            readOnly
            placeholder="Signature will appear here..."
            style={{ fontFamily: 'monospace', fontSize: '0.875rem' }}
          />
        </div>
      )}

      {verificationResult && (
        <div className={`history-item ${verificationResult.isValid ? 'valid' : 'invalid'}`}>
          <h3>Verification Result</h3>
          <div className={`status-badge ${verificationResult.isValid ? 'valid' : 'invalid'}`}>
            {verificationResult.isValid ? 'Valid' : 'Invalid'} Signature
          </div>
          <p><strong>Signer:</strong> {verificationResult.signer}</p>
          <p><strong>Message:</strong> {verificationResult.originalMessage}</p>
        </div>
      )}
    </div>
  )
}
