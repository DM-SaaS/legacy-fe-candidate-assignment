import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import AuthEmailHeadless from './components/AuthEmailHeadless';
import CreateWallet from './components/CreateWallet';
import SignMessage from './components/SignMessage';
import History from './components/History';

export default function App() {
  const { user, primaryWallet } = useDynamicContext();

  return (
    <div className="container">
      <h1>Dynamic Headless - Message Signer & Verifier</h1>
      <p style={{opacity:0.8}}>Authenticate headlessly, create/use an embedded wallet, sign any message, and verify it on the backend.</p>

      <div className="row" style={{marginTop:20}}>
        <div className="card">
          <h3>{'1) Headless Email Auth'}</h3>
          <AuthEmailHeadless />
        </div>
        <div className="card">
          <h3>{'2) Embedded Wallet'}</h3>
          <CreateWallet />
        </div>
      </div>

      <div className="card" style={{marginTop:16}}>
        <h3>{'3) Sign & Verify'}</h3>
        <p><strong>Status:</strong> {user ? 'Authenticated' : 'Not authenticated'} · Wallet: {primaryWallet ? primaryWallet.address : '—'}</p>
        <SignMessage />
      </div>

      <div className="card" style={{marginTop:16}}>
        <h3>History</h3>
        <History />
      </div>
    </div>
  );
}