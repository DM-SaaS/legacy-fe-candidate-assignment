import { useDynamicContext } from "@dynamic-labs/sdk-react-core";
import { FormEvent } from "react";
import { toast } from 'sonner';

import { useSignedMessages } from "./signed-messages.context";

interface WithSignerResponse {
  signer: string;
}

export const SignedMessages = () => {
  const { primaryWallet } = useDynamicContext();
  const { signedMessages, addSignedMessage } = useSignedMessages();

  const onSubmitMessageHandler = async (event: FormEvent<HTMLFormElement>): Promise<WithSignerResponse> => {
    event.preventDefault();

    const target = event.target as HTMLFormElement;
    const message = target.message.value;

    if (!primaryWallet) {
      throw new Error('No primary wallet found');
    }
    const signature = await primaryWallet.signMessage(message);

    if (!signature) {
      throw new Error('Failed to sign message');
    }
  
    const serverResponse = await fetch(`${import.meta.env.VITE_BASE_API_URL}/verify-signature`, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({ message, signature }),
    }).then(response => response.json());

    if (!serverResponse.isValid) {
      throw new Error('Invalid signature');
    }

    addSignedMessage({ message, signature });
    target.reset();

    return serverResponse;
  };

  const formatAddress = (address: string | undefined) => {
    if (!address) return 'Not connected';
    return address;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 px-4 py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">
            Message Signer & Verifier
          </h1>
          <p className="text-slate-600">
            Sign messages with your wallet and verify their authenticity
          </p>
        </div>

        {/* Wallet Address Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Connected Wallet</p>
              <p className="text-lg font-mono text-slate-900">
                {formatAddress(primaryWallet?.address)}
              </p>
            </div>
            <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></div>
          </div>
        </div>

        {/* Sign Message Form */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Sign a Message</h2>
          <form 
            key='message-form' 
            onSubmit={(event) => toast.promise(onSubmitMessageHandler(event), {
              loading: 'Signing message...',
              success: (data: WithSignerResponse) => `Message signed successfully\nby wallet ${data.signer}`,
              error: 'Failed to sign message',
            })}
            className="space-y-4"
          >
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                Message
              </label>
              <input
                id="message"
                name='message'
                placeholder='Enter your message to sign...'
                type='text'
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-900 placeholder:text-slate-400 bg-white resize-none"
                required
              />
            </div>
            <button
              type='submit'
              disabled={!primaryWallet}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Sign Message
            </button>
          </form>
        </div>

        {/* Signed Messages List */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Signed Messages</h2>
            {signedMessages.length > 0 && (
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                {signedMessages.length} {signedMessages.length === 1 ? 'message' : 'messages'}
              </span>
            )}
          </div>

          {signedMessages.length === 0 ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
                <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-slate-500 text-sm">No signed messages yet</p>
              <p className="text-slate-400 text-xs mt-1">Sign a message above to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              {signedMessages.map((signedMessage, index) => (
                <div
                  key={index}
                  className="border border-slate-200 rounded-lg p-5 hover:border-slate-300 hover:shadow-sm transition-all duration-200 bg-slate-50/50"
                >
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                        Message
                      </p>
                      <p className="text-slate-900 font-medium break-words">
                        {signedMessage.message}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-200">
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                        Signature
                      </p>
                      <p className="text-slate-700 font-mono text-sm break-all">
                        {signedMessage.signature}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
