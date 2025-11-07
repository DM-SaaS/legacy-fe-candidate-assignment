import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface SignedMessage {
  message: string;
  signature: string;
}

interface SignedMessagesContextType {
  signedMessages: SignedMessage[];
  addSignedMessage: (message: SignedMessage) => void;
  clearSignedMessages: () => void;
}

const SignedMessagesContext = createContext<SignedMessagesContextType | undefined>(undefined);

const STORAGE_KEY = "signed-messages";

// Helper function to load from localStorage
const loadFromStorage = (): SignedMessage[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error("Failed to load signed messages from localStorage:", error);
  }
  return [];
};

// Helper function to save to localStorage
const saveToStorage = (messages: SignedMessage[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch (error) {
    console.error("Failed to save signed messages to localStorage:", error);
  }
};

interface SignedMessagesProviderProps {
  children: ReactNode;
}

export const SignedMessagesProvider = ({ children }: SignedMessagesProviderProps) => {
  const [signedMessages, setSignedMessages] = useState<SignedMessage[]>(() => {
    // Initialize from localStorage on mount
    return loadFromStorage();
  });

  // Save to localStorage whenever signedMessages changes
  useEffect(() => {
    saveToStorage(signedMessages);
  }, [signedMessages]);

  const addSignedMessage = (message: SignedMessage) => {
    setSignedMessages((prev) => [message, ...prev]);
  };

  const clearSignedMessages = () => {
    setSignedMessages([]);
  };

  return (
    <SignedMessagesContext.Provider
      value={{
        signedMessages,
        addSignedMessage,
        clearSignedMessages,
      }}
    >
      {children}
    </SignedMessagesContext.Provider>
  );
};

export const useSignedMessages = (): SignedMessagesContextType => {
  const context = useContext(SignedMessagesContext);
  if (context === undefined) {
    throw new Error("useSignedMessages must be used within a SignedMessagesProvider");
  }
  return context;
};

