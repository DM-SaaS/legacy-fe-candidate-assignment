import React from 'react'
import { AuthSection } from './components/AuthSection'
import { MessageSection } from './components/MessageSection'
import { HistorySection } from './components/HistorySection'
import { Shield, MessageSquare, History } from 'lucide-react'

function App() {
  return (
    <div className="container">
      <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <Shield size={32} />
          Web3 Message Signer & Verifier
        </h1>
        <p>Sign messages with your Dynamic.xyz embedded wallet and verify signatures on the backend</p>
      </header>

      <main>
        <AuthSection />
        <MessageSection />
        <HistorySection />
      </main>

      <footer style={{ textAlign: 'center', marginTop: '3rem', padding: '2rem', color: '#888' }}>
        <p>Built with React, Dynamic.xyz, and Node.js</p>
      </footer>
    </div>
  )
}

export default App
