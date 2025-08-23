import type { FC } from 'react';
import { ProviderEnum } from '@dynamic-labs/types';
import { WalletIcon } from '@dynamic-labs/wallet-book';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import { useLoginModalLogic } from '../../hooks/useLoginModalLogic';
import { LoginModalProps } from '@/types';
import { GoogleIconFallback, GitHubIconFallback } from '@/icons';

const LoginModal: FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const { user } = useDynamicContext();
  const {
    // State
    isOtpStep,
    isMfaStep,
    mfaMethod,
    email,
    isLoading,
    error,
    
    // Actions
    setMfaMethod,
    handleBackToEmail,
    handleClose,
    
    // Authentication handlers
    handleEmailSubmit,
    handleOtpSubmit,
    handleSocialSignIn,
    socialProcessing,
    socialError,
    popularWallets,
    handleWalletConnect,
    handleMfaPrompt,
    handlePasskeyMfa,
    handleTotpMfa,
  } = useLoginModalLogic({ onClose });

  if (!isOpen) return null;

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
      <h2 className="m-0 text-2xl font-semibold text-gray-900 text-center mb-6">
        {user && isMfaStep ? 'Setup Multi-Factor Authentication' : 
         isMfaStep ? 'Multi-Factor Authentication' : 
         isOtpStep ? 'Verify Your Email' : 'Welcome'}
      </h2>
      
      <div>
        {(isMfaStep || user) ? (
            // MFA step (either during login or post-login setup)
            <>
              <p className="text-center text-gray-600 text-base mb-6">
                {user ? 
                  'Add an extra layer of security to your account' : 
                  'Complete multi-factor authentication'
                }
              </p>
              
              <div className="flex flex-col gap-3 mb-6">
                <button 
                  className="w-full p-4 border-2 border-gray-200 rounded-lg bg-white text-gray-700 cursor-pointer transition-all duration-200 text-left flex items-start gap-3 hover:border-indigo-500 hover:bg-gray-50 hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                  onClick={() => setMfaMethod('totp')}
                  disabled={isLoading}
                >
                  <div className="text-2xl min-w-8 h-8 flex items-center justify-center bg-gray-100 rounded-md mt-0.5">
                    🔐
                  </div>
                  <div>
                    <div className="font-semibold mb-1 text-gray-900">Authenticator App</div>
                    <div className="text-sm text-gray-500 leading-tight">Use Google Authenticator or similar</div>
                  </div>
                </button>
                
                <button 
                  className="w-full p-4 border-2 border-gray-200 rounded-lg bg-white text-gray-700 cursor-pointer transition-all duration-200 text-left flex items-start gap-3 hover:border-indigo-500 hover:bg-gray-50 hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                  onClick={handlePasskeyMfa}
                  disabled={isLoading}
                >
                  <div className="text-2xl min-w-8 h-8 flex items-center justify-center bg-gray-100 rounded-md mt-0.5">
                    🔑
                  </div>
                  <div>
                    <div className="font-semibold mb-1 text-gray-900">Passkey</div>
                    <div className="text-sm text-gray-500 leading-tight">Use biometric or security key</div>
                  </div>
                </button>
                
                <button 
                  className="w-full p-4 border-2 border-gray-200 rounded-lg bg-white text-gray-700 cursor-pointer transition-all duration-200 text-left flex items-start gap-3 hover:border-indigo-500 hover:bg-gray-50 hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                  onClick={handleMfaPrompt}
                  disabled={isLoading}
                >
                  <div className="text-2xl min-w-8 h-8 flex items-center justify-center bg-gray-100 rounded-md mt-0.5">
                    ⚡
                  </div>
                  <div>
                    <div className="font-semibold mb-1 text-gray-900">Dynamic UI</div>
                    <div className="text-sm text-gray-500 leading-tight">Use Dynamic's MFA interface</div>
                  </div>
                </button>
              </div>

              {mfaMethod === 'totp' && (
                <form onSubmit={handleTotpMfa}>
                  <div className="mb-4">
                    <label htmlFor="totpCode" className="block text-sm font-medium text-gray-700 mb-2">Authenticator Code</label>
                    <input 
                      type="text" 
                      id="totpCode"
                      name="totpCode" 
                      placeholder="Enter 6-digit code" 
                      required
                      disabled={isLoading}
                      maxLength={6}
                      className="w-full p-3 border border-gray-300 rounded-lg text-base transition-all duration-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed text-center font-mono text-lg tracking-widest"
                    />
                  </div>
                  
                  {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                      {error}
                    </div>
                  )}
                  
                  <button 
                    type="submit" 
                    className="w-full bg-indigo-500 text-white border-none py-3 px-6 rounded-lg text-base font-medium cursor-pointer transition-all duration-200 hover:bg-indigo-600 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none mb-3"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Verifying...' : 'Verify Code'}
                  </button>
                  
                  <button 
                    type="button" 
                    className="w-full bg-gray-100 text-gray-700 border-none py-3 px-6 rounded-lg text-base font-medium cursor-pointer transition-all duration-200 hover:bg-gray-200 disabled:opacity-60 disabled:cursor-not-allowed"
                    onClick={() => setMfaMethod(null)}
                    disabled={isLoading}
                  >
                    Back to MFA Options
                  </button>
                </form>
              )}

              {!mfaMethod && (
                <button 
                  type="button" 
                  className="w-full bg-gray-100 text-gray-700 border-none py-3 px-6 rounded-lg text-base font-medium cursor-pointer transition-all duration-200 hover:bg-gray-200 disabled:opacity-60 disabled:cursor-not-allowed"
                  onClick={user ? handleClose : handleBackToEmail}
                  disabled={isLoading}
                >
                  {user ? 'Close' : 'Back to Login'}
                </button>
              )}
            </>
          ) : !isOtpStep ? (
            <>
              
              {/* Social Login Buttons */}
              <div className="flex flex-col gap-3 mb-6">
                <button 
                  className="w-full bg-white border-2 border-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium cursor-pointer transition-all duration-200 flex items-center justify-center gap-3 hover:border-gray-300 hover:bg-gray-50 hover:-translate-y-0.5 hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
                  onClick={() => handleSocialSignIn(ProviderEnum.Google)}
                  disabled={socialProcessing || isLoading}
                >
                  <GoogleIconFallback />
                  <span>Continue with Google</span>
                </button>
                
                <button 
                  className="w-full bg-white border-2 border-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium cursor-pointer transition-all duration-200 flex items-center justify-center gap-3 hover:border-gray-300 hover:bg-gray-50 hover:-translate-y-0.5 hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
                  onClick={() => handleSocialSignIn(ProviderEnum.Github)}
                  disabled={socialProcessing || isLoading}
                >
                  <GitHubIconFallback />
                  <span>Continue with GitHub</span>
                </button>
              </div>

              {/* Social Error Display */}
              {socialError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                  <strong>Social Authentication Error:</strong> {socialError.message}
                </div>
              )}

              {/* Divider */}
              <div className="relative flex items-center my-6">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="px-4 text-sm text-gray-500 bg-white">Or continue with</span>
                <div className="flex-grow border-t border-gray-200"></div>
              </div>

              {/* Email form */}
              <form onSubmit={handleEmailSubmit}>
                <div className="mb-4">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email" 
                    placeholder="Enter your email address"
                    required
                    disabled={isLoading}
                    className="w-full p-3 border border-gray-300 rounded-lg text-base transition-all duration-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                  />
                </div>
                
                {error && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                    {error}
                  </div>
                )}
                
                <button 
                  type="submit" 
                  className="w-full bg-indigo-500 text-white border-none py-3 px-6 rounded-lg text-base font-medium cursor-pointer transition-all duration-200 hover:bg-indigo-600 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                  disabled={isLoading}
                >
                  {isLoading ? 'Sending code...' : 'Continue with Email'}
                </button>
              </form>

              {/* Wallet Section */}
              {popularWallets.length > 0 && (
                <>
                  <div className="relative flex items-center my-6">
                    <div className="flex-grow border-t border-gray-200"></div>
                    <span className="px-4 text-sm text-gray-500 bg-white">Or connect a wallet</span>
                    <div className="flex-grow border-t border-gray-200"></div>
                  </div>

                  <div className="mb-6">
                    <div className="flex flex-col gap-2">
                      {popularWallets.map((wallet: any) => (
                        <button
                          key={wallet.key}
                          className="w-full bg-white border-2 border-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium cursor-pointer transition-all duration-200 flex items-center justify-center gap-3 hover:border-gray-300 hover:bg-gray-50 hover:-translate-y-0.5 hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed min-h-12"
                          onClick={() => handleWalletConnect(wallet.key)}
                          disabled={isLoading || socialProcessing}
                        >
                          <div className="wallet-icon-container w-6 h-6 flex items-center justify-center overflow-hidden">
                            <WalletIcon walletKey={wallet.key} />
                          </div>
                          <span>{wallet.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </>
          ) : (
            // OTP form
            <form onSubmit={handleOtpSubmit}>
              <div className="mb-4">
                <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">Verification Code</label>
                <p className="text-sm text-gray-600 mb-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                  We sent a verification code to <strong>{email}</strong>. 
                  If this is your first time, we'll create your account after verification.
                </p>
                <input 
                  type="text" 
                  id="otp"
                  name="otp" 
                  placeholder="Enter 6-digit code" 
                  required
                  disabled={isLoading}
                  maxLength={6}
                  className="w-full p-3 border border-gray-300 rounded-lg text-base transition-all duration-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed text-center font-mono text-lg tracking-widest"
                />
              </div>
              
              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                  {error}
                </div>
              )}
              
              <button 
                type="submit" 
                className="w-full bg-indigo-500 text-white border-none py-3 px-6 rounded-lg text-base font-medium cursor-pointer transition-all duration-200 hover:bg-indigo-600 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none mb-3"
                disabled={isLoading}
              >
                {isLoading ? 'Verifying...' : 'Verify & Continue'}
              </button>
              
              <button 
                type="button" 
                className="w-full bg-gray-100 text-gray-700 border-none py-3 px-6 rounded-lg text-base font-medium cursor-pointer transition-all duration-200 hover:bg-gray-200 disabled:opacity-60 disabled:cursor-not-allowed"
                onClick={handleBackToEmail}
                disabled={isLoading}
              >
                Use Different Email
              </button>
            </form>
          )}
        </div>
      </div>
    );
  };

export default LoginModal;
