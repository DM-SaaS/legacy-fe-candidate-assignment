import React from 'react';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';

export const SignInCard = () => {
  const { setShowAuthFlow } = useDynamicContext();

  const handleAuthFow = () => {
        setShowAuthFlow(true);
  };

  return (
    <div className="sign-in-card card">
      <h1 className='text-black'>Welcome to Web3 Message Signer</h1>
      <p className='text-black'>
        Sign in with your Dynamic.xyz embedded wallet to start signing and verifying messages.
        Your messages will be cryptographically signed and verified on the blockchain.
      </p>
      <button 
        className="btn"
        onClick={handleAuthFow}
      >
        🚀 Sign In with Dynamic
      </button>
    </div>
  );
};
