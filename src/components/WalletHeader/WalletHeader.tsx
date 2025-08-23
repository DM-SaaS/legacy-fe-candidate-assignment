import { useNavigate } from 'react-router-dom';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import { Wallet, User, LogOut } from 'lucide-react';
import { formatAddress } from '@/utils/address';

export const WalletHeader = () => {
  const { user, primaryWallet, handleLogOut } = useDynamicContext();
  const navigate = useNavigate();

  const address = primaryWallet?.address;
  const formattedAddress = address ? formatAddress(address) : '';

  const handleLogout = () => {
    // No need to clear history since we use wallet-specific storage
    if (handleLogOut) {
      handleLogOut();
      navigate('/login');
    }
  };

  return (
    <div className="bg-gray-900 shadow-lg border-b border-gray-800 w-full flex-shrink-0">
      <div className="w-full px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
        <div className="flex justify-between items-center h-14 sm:h-16 w-full">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-lg flex items-center justify-center">
              <Wallet className="h-5 w-5 sm:h-6 sm:w-6 text-gray-900" />
            </div>
            <span className="text-lg sm:text-xl font-bold text-white">Web3Signer</span>
          </div>
          
          {user && address && (
            <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
              <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 bg-white/10 rounded-lg backdrop-blur-sm">
                <User className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-300" />
                <span className="text-xs sm:text-sm font-medium text-white">
                  {formattedAddress}
                </span>
              </div>
              
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-white bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 hover:border-white/30 transition-all duration-200 backdrop-blur-sm"
                title="Disconnect wallet"
              >
                <LogOut className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="hidden xs:inline">Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
