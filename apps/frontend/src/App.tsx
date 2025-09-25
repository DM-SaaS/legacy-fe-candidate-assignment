import { useState } from 'react';
import './App.css';
import { useInjectedWallet } from './hooks/useInjectedWallet';
import { loadHistory, saveHistory as saveToLocal } from './utils/storage';
import Header from './components/Header';
import MessageCard from './components/MessageCard';
import History from './components/History';
import Footer from './components/Footer';

function App() {
  const { wallet, connect } = useInjectedWallet();
  const [message, setMessage] = useState('Hello from Dynamic headless demo');
  const [history, setHistory] = useState(loadHistory());

  const connected = !!wallet;
  const backendUrl = import.meta.env.VITE_BACKEND_URL as string;
  const backendConfigured = typeof backendUrl === 'string' && backendUrl.length > 0;

  function saveHistory(next: typeof history) {
    setHistory(next);
    saveToLocal(next);
  }

  function clearHistory() {
    saveHistory([]);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-gray-100">
      <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
        <Header connected={connected} walletAddress={wallet?.address} connect={connect} />

        {!backendConfigured && (
          <div className="mt-6 rounded-md border border-yellow-500/30 bg-yellow-500/10 p-3 text-yellow-200">
            Backend URL is not configured. Start the backend and set VITE_BACKEND_URL.
          </div>
        )}

        <main className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <MessageCard
            connected={connected}
            message={message}
            setMessage={setMessage}
            wallet={wallet}
            history={history}
            setHistory={setHistory}
            saveHistory={saveHistory}
          />
          <History history={history} clearHistory={clearHistory} />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
