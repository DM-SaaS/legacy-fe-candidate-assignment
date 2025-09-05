import { FormEvent, useState } from 'react'
import { useConnectWithOtp, useDynamicContext } from '@dynamic-labs/sdk-react-core'

export default function HeadlessEmail() {
  const { user } = useDynamicContext()
  const { connectWithEmail, verifyOneTimePassword } = useConnectWithOtp()
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState<'email'|'otp'|'done'>('email')
  const [error, setError] = useState<string|null>(null)

  const submitEmail = async (e: FormEvent) => {
    e.preventDefault()
    setError(null); setLoading(true)
    try {
      await connectWithEmail(email)
      setStep('otp')
    } catch (err: any) {
      setError(err?.message ?? 'Failed to send OTP')
    } finally {
      setLoading(false)
    }
  }

  const submitOtp = async (e: FormEvent) => {
    e.preventDefault()
    setError(null); setLoading(true)
    try {
      await verifyOneTimePassword(otp)
      setStep('done')
    } catch (err: any) {
      setError(err?.message ?? 'Invalid OTP')
    } finally {
      setLoading(false)
    }
  }

  if (user) return null

  return (
    <div className="card">
      <h3>Sign in with Email (Headless)</h3>
      {step === 'email' && (
        <form onSubmit={submitEmail}>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="email@site.com" required />
          <button type="submit" disabled={loading || !email}>Send OTP</button>
        </form>
      )}
      {step === 'otp' && (
        <form onSubmit={submitOtp}>
          <input value={otp} onChange={e=>setOtp(e.target.value)} placeholder="Enter OTP" />
          <button type="submit" disabled={loading || otp.length < 4}>Verify</button>
        </form>
      )}
      {error && <p style={{color:'#ff9f9f'}}>{error}</p>}
    </div>
  )
}
