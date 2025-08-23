import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WalletProvider } from './contexts/WalletContext';
import { SignatureProvider } from './contexts/SignatureContext';
import Header from './components/Header';
import Home from './components/Home';
import VerifySignature from './components/VerifySignature';
import SignatureHistory from './components/SignatureHistory';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <Router>
      <WalletProvider>
        <SignatureProvider>
          <div className="min-h-screen bg-gray-50">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/verify" element={<VerifySignature />} />
                <Route path="/history" element={<SignatureHistory />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </SignatureProvider>
      </WalletProvider>
    </Router>
  );
}

export default App;
