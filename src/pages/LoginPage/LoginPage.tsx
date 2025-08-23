import { Wallet, Shield, Lock, Zap } from 'lucide-react';
import LoginModal from '@/components/LoginModal';
import { BACKGROUND_PATTERNS } from '@/constants/styles';

export const LoginPage = () => {
  return (
    <div className="h-screen overflow-hidden flex">
      {/* Left Panel - Dark Brand Section */}
      <div className="hidden lg:flex lg:w-1/2 bg-gray-900 text-white relative overflow-hidden">
        {/* Background Pattern/Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: BACKGROUND_PATTERNS.DOT_GRID_LIGHT,
            backgroundSize: '20px 20px'
          }}></div>
        </div>
        
        {/* Content - Scrollable if needed */}
        <div className="relative z-10 flex flex-col justify-between p-4 xl:p-8 2xl:p-12 w-full min-h-0 overflow-y-auto">
          {/* Top Section - Brand */}
          <div className="flex-shrink-0">
            <div className="flex items-center space-x-3 mb-4 xl:mb-6 2xl:mb-8">
              <div className="w-8 h-8 xl:w-10 xl:h-10 bg-white rounded-lg flex items-center justify-center">
                <Wallet className="h-5 w-5 xl:h-6 xl:w-6 text-gray-900" />
              </div>
              <span className="text-lg xl:text-xl font-bold">Web3Signer</span>
            </div>
            
            <h1 className="text-2xl xl:text-3xl 2xl:text-4xl font-bold mb-3 xl:mb-4 2xl:mb-6 leading-tight">
              Secure Message Signing
              <br />
              <span className="text-gray-300">Made Simple</span>
            </h1>
            
            <p className="text-gray-300 text-sm xl:text-base 2xl:text-lg leading-relaxed max-w-md">
              Connect your wallet and start signing messages with cryptographic security. 
              Verify signatures across multiple blockchain networks.
            </p>
          </div>

          {/* Middle Section - Features */}
          <div className="space-y-3 xl:space-y-4 2xl:space-y-6 flex-shrink-0 my-4 xl:my-6">
            <div className="flex items-center space-x-3 xl:space-x-4">
              <div className="w-6 h-6 xl:w-8 xl:h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="h-4 w-4 xl:h-5 xl:w-5 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-white text-sm xl:text-base">Military-grade Security</h3>
                <p className="text-gray-400 text-xs xl:text-sm">Your private keys never leave your wallet</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 xl:space-x-4">
              <div className="w-6 h-6 xl:w-8 xl:h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Lock className="h-4 w-4 xl:h-5 xl:w-5 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-white text-sm xl:text-base">Privacy First</h3>
                <p className="text-gray-400 text-xs xl:text-sm">No data tracking or personal information stored</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 xl:space-x-4">
              <div className="w-6 h-6 xl:w-8 xl:h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap className="h-4 w-4 xl:h-5 xl:w-5 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-white text-sm xl:text-base">Lightning Fast</h3>
                <p className="text-gray-400 text-xs xl:text-sm">Sign and verify messages in seconds</p>
              </div>
            </div>
          </div>

          {/* Bottom Section - Stats */}
          <div className="grid grid-cols-2 gap-4 xl:gap-6 2xl:gap-8 flex-shrink-0">
            <div>
              <div className="text-xl xl:text-2xl 2xl:text-3xl font-bold text-white">50K+</div>
              <div className="text-gray-400 text-xs xl:text-sm">Messages Signed</div>
            </div>
            <div>
              <div className="text-xl xl:text-2xl 2xl:text-3xl font-bold text-white">99.9%</div>
              <div className="text-gray-400 text-xs xl:text-sm">Uptime</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white overflow-y-auto">
        <div className="w-full max-w-md mx-auto p-4 sm:p-6 lg:p-8 h-full lg:h-auto flex flex-col justify-center">
          {/* Header - Hidden on small to iPad, shown on desktop */}
          <div className="hidden lg:block text-center mb-6 lg:mb-8 flex-shrink-0">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              Welcome
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
             Sign in to your account or create a new one
            </p>
          </div>

          {/* Inline Login Form - Always centered */}
          <div className="w-full flex justify-center flex-grow lg:flex-grow-0">
            <div className="w-full max-w-md">
              <LoginModal 
                isOpen={true} 
                onClose={() => {}} 
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
