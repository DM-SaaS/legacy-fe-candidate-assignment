import { useDynamicContext } from '@dynamic-labs/sdk-react-core'
import { FormEvent, useEffect, useState } from 'react'
import axios from 'axios'

type HistoryItem = { message: string; signature: string; address: string; isValid: boolean }

export default function Signer() {
  const { primaryWallet } = useDynamicContext()
  const [message, setMessage] = useState('')
  const [result, setResult] = useState<{isValid:boolean; signer:string; originalMessage:string}|null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string|null>(null)

  useEffect(() => {
    const saved = localStorage.getItem('signHistory')
    if (saved) setHistory(JSON.parse(saved))
  }, [])

  const saveHistory = (item: HistoryItem) => {
    const next = [item, ...history].slice(0, 20)
    setHistory(next)
    localStorage.setItem('signHistory', JSON.stringify(next))
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!primaryWallet?.address) return
    setLoading(true); setError(null)
      try {
        const msg = message.trim()
        if (!msg) throw new Error('Please enter a non-empty message')

        // ✅ Dynamic v4: sign directly on the wallet
        const signature = await (primaryWallet as any).signMessage(msg)

        if (!signature) throw new Error('Failed to sign')

        const address = primaryWallet.address
        const { data } = await axios.post(
          `${import.meta.env.VITE_API_BASE}/verify-signature`,
          { message: msg, signature, address }
        )

        setResult(data)
        saveHistory({ message: msg, signature, address, isValid: data.isValid })
        setMessage('')
      } catch (err: any) {
        setError(err?.message ?? 'Sign or verify failed')
      } finally {
        setLoading(false)
      }
  }

  if (!primaryWallet?.address) return null

  return (
    <div className="card">
      <h3>Sign a custom message</h3>
      <form onSubmit={onSubmit}>
        <textarea value={message} onChange={(e)=>setMessage(e.target.value)} placeholder="Type any message..." required />
        <button type="submit" disabled={loading || !message.trim()}>Sign & Verify</button>
      </form>

      {result && (
        <div className="mt">
          <p><b>Valid:</b> {String(result.isValid)}</p>
          <p><b>Signer:</b> {result.signer}</p>
          <p><b>Original:</b> {result.originalMessage}</p>
        </div>
      )}

      {error && <p style={{color:'#ff9f9f'}} className="mt">{error}</p>}

      <div className="mt">
        <h4>Local History</h4>
        <ul>
          {history.map((h, i)=>(
            <li key={i}>
              <code>{h.message}</code> — {h.isValid ? '✅' : '❌'} ({h.address.slice(0,6)}…)
            </li>
          ))}
        </ul>
        {history.length > 0 && (
          <button onClick={()=>{ setHistory([]); localStorage.removeItem('signHistory'); }} className="mt">Clear history</button>
        )}
      </div>
    </div>
  )
}
