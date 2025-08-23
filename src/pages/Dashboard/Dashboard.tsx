import { WalletHeader } from '@/components/WalletHeader';
import { MessageSigningForm } from '@/components/MessageSigningForm';
import { MessageHistory } from '@/components/MessageHistory';
import { useDynamicWallet } from '@/hooks/useDynamicWallet';
import { BACKGROUND_PATTERNS } from '@/constants/styles';

export const Dashboard = () => {
  // Lift the wallet state to the Dashboard level to share between components
  const walletData = useDynamicWallet();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 flex flex-col">
      <WalletHeader />
      
      {/* Background Pattern - Similar to Login Page */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: BACKGROUND_PATTERNS.DOT_GRID,
          backgroundSize: '20px 20px'
        }}></div>
      </div>
      
      <main className="relative z-10 flex-1 w-full px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-4 sm:py-6 lg:py-8">
        <div className="max-w-none mx-auto w-full h-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 w-full h-full">
            {/* Left Column - Message Signing */}
            <div className="w-full flex flex-col lg:justify-start">
              <MessageSigningForm walletData={walletData} />
            </div>
            
            {/* Right Column - Message History */}
            <div className="w-full flex flex-col">
              <MessageHistory walletData={walletData} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
