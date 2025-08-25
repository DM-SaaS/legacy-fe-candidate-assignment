import { useIsLoggedIn } from '@dynamic-labs/sdk-react-core';
import { Routes, Route, Navigate } from 'react-router-dom';
import AuthEmail from './components/AuthEmail';
import WalletPanel from './components/WalletPanel';

const envId: string = import.meta.env.VITE_DYNAMIC_ENVIRONMENT_ID;

export default function App() {
  const isLoggedIn = useIsLoggedIn();

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      <div className="max-w-3xl mx-auto p-6 space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">
            Web3 App powered by Dynamic
          </h1>
        </header>
        <Routes>
          <Route
            path="/"
            element={
              isLoggedIn ? (
                <>
                  <WalletPanel />
                </>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          <Route path="/auth" element={<AuthEmail environmentId={envId} />} />
          <Route path="*" element={<Navigate to={isLoggedIn ? '/' : '/auth'} replace />} />
        </Routes>
      </div>
    </div>
  );
}
