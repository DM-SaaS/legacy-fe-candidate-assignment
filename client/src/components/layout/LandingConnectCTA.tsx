import React from 'react';
import Button from '../ui/Button';
import Card from '../ui/Card';

interface LandingConnectCTAProps {
  onConnect: () => void;
}

const LandingConnectCTA: React.FC<LandingConnectCTAProps> = ({ onConnect }) => {
  return (
    <Card className="mx-auto w-full max-w-md bg-white/5 p-8 text-center space-y-6 animate-fade-lift">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold tracking-tight text-slate-200">Connect your wallet</h2>
        <p className="text-xs text-slate-400 leading-relaxed">
          Authenticate with email OTP to start signing messages and verifying signatures.
        </p>
      </div>
      <Button onClick={onConnect} variant="primary" size="lg" className="w-full">
        Launch Connect
      </Button>
    </Card>
  );
};

export default LandingConnectCTA;
