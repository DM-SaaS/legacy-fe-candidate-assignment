import { History, Trash2, ChevronDown, ChevronRight, Copy } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { MessageHistoryProps, SignedMessage } from '@/types';
import { useClipboard } from '@/hooks/useClipboard';
import { useToggleSet } from '@/hooks/useToggleSet';
import { getStyledStatusIcon, getStatusText, getStatusColor } from '@/utils/status';

export const MessageHistory = ({ walletData }: MessageHistoryProps) => {
  const { signedMessages, clearHistory } = walletData;
  const { toggle: toggleMessage, has: isExpanded } = useToggleSet<string>();
  const { copyToClipboard } = useClipboard();

  if (signedMessages.length === 0) {
    return (
      <div className="card h-full max-h-[80vh] flex flex-col">
        <div className="flex items-center gap-3 mb-4 flex-shrink-0">
          <History className="h-6 w-6 text-primary-600" />
          <h2 className="text-xl font-semibold text-gray-900">Message History</h2>
        </div>
        <div className="text-center py-8 flex-1 flex flex-col justify-center">
          <History className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No messages signed yet</p>
          <p className="text-sm text-gray-400 mt-1">
            Sign your first message to see it appear here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card h-full max-h-[80vh] flex flex-col">
      <div className="flex items-center justify-between mb-6 flex-shrink-0">
        <div className="flex items-center gap-3">
          <History className="h-6 w-6 text-primary-600" />
          <h2 className="text-xl font-semibold text-gray-900">Message History</h2>
          <span className="bg-gray-100 text-gray-800 text-sm px-2 py-1 rounded-full">
            {signedMessages.length}
          </span>
        </div>
        <button
          onClick={clearHistory}
          className="btn-secondary flex items-center gap-2 text-sm"
        >
          <Trash2 className="h-4 w-4" />
          Clear History
        </button>
      </div>

      <div className="space-y-4 overflow-y-auto flex-1 pr-2 scroll-smooth">
        {signedMessages.map((signedMessage: SignedMessage) => {
          const messageExpanded = isExpanded(signedMessage.id);
          
          return (
            <div key={signedMessage.id} className="border border-gray-200 rounded-lg overflow-hidden">
              {/* Header - Always visible */}
              <div 
                className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => toggleMessage(signedMessage.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {messageExpanded ? (
                      <ChevronDown className="h-4 w-4 text-gray-500" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-gray-500" />
                    )}
                    {getStyledStatusIcon(signedMessage.isValid)}
                    <span className={`text-sm px-2 py-1 rounded-full ${getStatusColor(signedMessage.isValid)}`}>
                      {getStatusText(signedMessage.isValid)}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {formatDistanceToNow(signedMessage.timestamp, { addSuffix: true })}
                  </span>
                </div>
                
                {/* Message preview when collapsed */}
                {!messageExpanded && (
                  <div className="mt-2 text-sm text-gray-600 truncate">
                    <span className="font-medium">Message:</span> {signedMessage.message}
                  </div>
                )}
              </div>

              {/* Expandable content */}
              {messageExpanded && (
                <div className="px-4 pb-4 border-t border-gray-100">
                  <div className="mb-3 mt-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">Message</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          copyToClipboard(signedMessage.message, 'Message');
                        }}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded border">
                      {signedMessage.message}
                    </p>
                  </div>

                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">Signature</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          copyToClipboard(signedMessage.signature, 'Signature');
                        }}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs font-mono text-gray-600 bg-gray-50 p-3 rounded border break-all">
                      {signedMessage.signature}
                    </p>
                  </div>

                  {signedMessage.signer && (
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">Signer Address</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            copyToClipboard(signedMessage.signer!, 'Address');
                          }}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-xs font-mono text-gray-600 bg-gray-50 p-3 rounded border">
                        {signedMessage.signer}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
