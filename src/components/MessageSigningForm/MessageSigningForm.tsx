import { useState } from 'react';
import { apiService } from '@/services/apiService';
import { MessageSquare, Send, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { MessageSigningFormProps } from '@/types';
import { validateMessage, isMessageTooLong } from '@/utils/validation';
import { MESSAGE_LIMITS } from '@/constants/ui';
import { LoadingSpinner } from '@/components/LoadingSpinner';

export const MessageSigningForm = ({ walletData }: MessageSigningFormProps) => {
  const [message, setMessage] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const { signMessage, isSigningMessage, updateMessageVerification } = walletData;

  const messageTooLong = isMessageTooLong(message);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = validateMessage(message);
    
    if (!validation.isValid) {
      toast.error(validation.error!);
      return;
    }

    try {
      const trimmedMessage = message.trim();
      toast.loading('Signing message...', { id: 'signing' });
      const signResult = await signMessage(trimmedMessage);
      
      if (!signResult) {
        toast.error('Failed to sign message', { id: 'signing' });
        return;
      }

      const { signature, messageId } = signResult;
      toast.success('Message signed successfully!', { id: 'signing' });

      setIsVerifying(true);
      toast.loading('Verifying signature...', { id: 'verifying' });

      try {
        const verification = await apiService.verifySignature({
          message: trimmedMessage,
          signature,
        });

        updateMessageVerification(messageId, verification.isValid, verification.signer || undefined);

        if (verification.isValid) {
          toast.success(`Signature verified! Signed by: ${verification.signer?.slice(0, 6)}...${verification.signer?.slice(-4)}`, { id: 'verifying' });
        } else {
          toast.error(`Signature verification failed: ${verification.error || 'Unknown error'}`, { id: 'verifying' });
        }
      } catch (verificationError) {
        console.error('Verification error:', verificationError);
        toast.error('Failed to verify signature with backend', { id: 'verifying' });
      }

      setMessage('');
    } catch (error) {
      console.error('Signing error:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to sign message', { id: 'signing' });
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="card relative h-full lg:h-auto flex flex-col">
      {(isSigningMessage || isVerifying) && (
        <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10 rounded-xl">
          <LoadingSpinner 
            size="lg"
            text={isSigningMessage ? 'Signing message...' : 'Verifying signature...'}
          />
        </div>
      )}
      
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6 flex-shrink-0">
        <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6 text-primary-600" />
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Sign a Message</h2>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-none">
        <div className="flex-1 lg:flex-none mb-4">
          <label htmlFor="message" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
            Enter your message
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message here..."
            rows={4}
            className={`input-field resize-none h-24 sm:h-32 lg:h-32 ${messageTooLong ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : ''}`}
            disabled={isSigningMessage || isVerifying}
            required
          />
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-1 gap-1 sm:gap-0">
            <div className={`text-xs sm:text-sm ${messageTooLong ? 'text-red-600' : 'text-gray-500'}`}>
              {message.length.toLocaleString()} / {MESSAGE_LIMITS.MAX_LENGTH.toLocaleString()} characters
            </div>
            {messageTooLong && (
              <div className="text-xs sm:text-sm text-red-600 font-medium">
                Message too long
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 lg:flex-shrink-0">
          <div className="text-xs sm:text-sm text-gray-500 order-2 sm:order-1">
            {message.trim() ? 'Ready to sign' : 'Enter a message to continue'}
          </div>
          
          <button
            type="submit"
            disabled={isSigningMessage || isVerifying || !message.trim() || messageTooLong}
            className="btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3 order-1 sm:order-2"
          >
            {isSigningMessage || isVerifying ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="hidden sm:inline">{isSigningMessage ? 'Signing...' : 'Verifying...'}</span>
                <span className="sm:hidden">{isSigningMessage ? 'Signing' : 'Verifying'}</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span className="hidden sm:inline">Sign & Verify Message</span>
                <span className="sm:hidden">Sign & Verify</span>
              </>
            )}
          </button>
        </div>
      </form>

      <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-blue-50 rounded-lg lg:flex-shrink-0">
        <p className="text-xs sm:text-sm text-blue-800">
          <strong>How it works:</strong> Your message will be signed with your connected wallet, 
          then automatically verified by our backend to ensure the signature is valid.
        </p>
      </div>
    </div>
  );
};
