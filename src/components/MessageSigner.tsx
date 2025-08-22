import { useState, useEffect } from 'react';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Loader2, Send, CheckCircle, XCircle, Wallet } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface SignedMessage {
  id: string;
  message: string;
  signature: string;
  timestamp: string;
  verificationResult?: {
    isValid: boolean;
    signer: string;
    error?: string;
  };
}

export function MessageSigner() {
  const { primaryWallet, user, setShowAuthFlow, handleLogOut } = useDynamicContext();
  const { toast } = useToast();
  
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [signedMessages, setSignedMessages] = useState<SignedMessage[]>([]);

  const handleSignMessage = async () => {
    if (!primaryWallet || !message.trim()) return;

    setIsLoading(true);
    try {
      const signature = await primaryWallet.signMessage(message);
      
      const newSignedMessage: SignedMessage = {
        id: Date.now().toString(),
        message,
        signature,
        timestamp: new Date().toISOString(),
      };

      // Send to backend for verification
      const response = await fetch('http://localhost:3001/verify-signature', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          signature,
        }),
      });

      if (response.ok) {
        const verificationResult = await response.json();
        newSignedMessage.verificationResult = verificationResult;
        
        toast({
          title: verificationResult.isValid ? "Message verified!" : "Verification failed",
          description: verificationResult.isValid 
            ? `Signed by ${verificationResult.signer.slice(0, 6)}...${verificationResult.signer.slice(-4)}`
            : verificationResult.error,
          variant: verificationResult.isValid ? "default" : "destructive",
        });
      }

      setSignedMessages(prev => [newSignedMessage, ...prev]);
      setMessage('');
      
      // Save to localStorage
      const stored = localStorage.getItem('signedMessages');
      const existing = stored ? JSON.parse(stored) : [];
      localStorage.setItem('signedMessages', JSON.stringify([newSignedMessage, ...existing]));

    } catch (error: any) {
      toast({
        title: "Signing failed",
        description: error.message || "Failed to sign message",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  // Load messages from localStorage on component mount
  useEffect(() => {
    const stored = localStorage.getItem('signedMessages');
    if (stored) {
      setSignedMessages(JSON.parse(stored));
    }
  }, []);

  if (!primaryWallet) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="glass-card p-8 max-w-md w-full text-center space-y-6">
          <div className="space-y-3">
            <Wallet className="h-16 w-16 mx-auto text-primary" />
            <h2 className="text-2xl font-bold gradient-text">Connect Your Wallet</h2>
            <p className="text-muted-foreground">
              Connect your wallet to start signing messages securely
            </p>
          </div>
          <Button 
            onClick={() => setShowAuthFlow(true)}
            className="w-full bg-gradient-primary hover:opacity-90 transition-smooth"
            size="lg"
          >
            Connect Wallet
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <p className="text-5xl font-bold gradient-text z-10 pb-8">Web3 Message Signer</p>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Sign custom messages with your wallet and verify them on-chain
          </p>
          
          {/* Wallet Info */}
          <Card className="glass-card p-4 max-w-md mx-auto">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Connected Wallet:</span>
              <Badge variant="outline" className="font-mono">
                {formatAddress(primaryWallet.address)}
              </Badge>
              <Button 
                onClick={()=> {handleLogOut()}} 
                className="w-20 bg-gradient-primary hover:opacity-90 transition-smooth"
              >
                Logout       
              </Button>    
            </div>
          
          </Card>

        </div>

        {/* Message Signer Form */}
        <Card className="glass-card p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="message" className="text-lg font-semibold">
              Enter Your Message
            </Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message here..."
              className="min-h-32 bg-background/50 border-border/50 focus:border-primary transition-smooth"
            />
          </div>
          
          <Button
            onClick={handleSignMessage}
            disabled={!message.trim() || isLoading}
            className="w-full bg-gradient-primary hover:opacity-90 transition-smooth"
            size="lg"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
            ) : (
              <Send className="h-5 w-5 mr-2" />
            )}
            {isLoading ? 'Signing...' : 'Sign Message'}
          </Button>
        </Card>

        {/* Message History */}
        {signedMessages.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Message History</h2>
            <div className="space-y-4">
              {signedMessages.map((signedMsg) => (
                <Card key={signedMsg.id} className="glass-card p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2">
                        {signedMsg.verificationResult?.isValid ? (
                          <CheckCircle className="h-5 w-5 text-success" />
                        ) : signedMsg.verificationResult?.isValid === false ? (
                          <XCircle className="h-5 w-5 text-destructive" />
                        ) : (
                          <div className="h-5 w-5 rounded-full bg-muted animate-pulse" />
                        )}
                        <Badge variant={signedMsg.verificationResult?.isValid ? "outline" : "secondary"}>
                          {signedMsg.verificationResult?.isValid ? "Verified" : 
                           signedMsg.verificationResult?.isValid === false ? "Failed" : "Pending"}
                        </Badge>
                      </div>
                      
                      <blockquote className="text-lg border-l-4 border-primary pl-4 italic">
                        "{signedMsg.message}"
                      </blockquote>
                      
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div>Signed: {formatTimestamp(signedMsg.timestamp)}</div>
                        {signedMsg.verificationResult?.signer && (
                          <div>Verified Signer: {formatAddress(signedMsg.verificationResult.signer)}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}