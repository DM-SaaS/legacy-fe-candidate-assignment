import React, { useState, useEffect } from 'react'
import { useDynamicContext } from '@dynamic-labs/sdk-react-core'
import { DynamicWidget } from '@dynamic-labs/sdk-react-core'
import { SignInCard } from './components/SignInCard.jsx'
import { MessageSigner } from './components/MessageSigner.jsx'
import { MessageHistory } from './components/MessageHistory.jsx'
import { Header } from './components/Header.jsx'
import { messageHistoryStorage } from './utils/secureStorage.js'
import './App.css'

function App() {
  const { user, isAuthenticated, handleLogOut, primaryWallet } = useDynamicContext()
  const [messageHistory, setMessageHistory] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  // Load message history from secure storage on component mount
  useEffect(() => {
    try {
      const savedHistory = messageHistoryStorage.load()
      setMessageHistory(savedHistory)
    } catch (error) {
      console.error('Error loading message history:', error)
      setMessageHistory([])
    }
  }, [])

  // Save message history to secure storage whenever it changes
  useEffect(() => {
    if (messageHistory.length > 0) {
      messageHistoryStorage.save(messageHistory)
    }
  }, [messageHistory])

  const addToHistory = (newEntry) => {
    setMessageHistory(prev => {
      const updatedHistory = [newEntry, ...prev]
      // Also save to secure storage immediately
      messageHistoryStorage.addMessage(newEntry)
      return updatedHistory
    })
  }

  const clearHistory = () => {
    setMessageHistory([])
    messageHistoryStorage.clear()
  }

  return (
    <div className="App">
      <Header 
        user={user} 
        isAuthenticated={isAuthenticated} 
        onLogout={handleLogOut}
        isLoading={isLoading}
      />
      
      <main className="container">
        {!isAuthenticated ? (
          <SignInCard />
        ) : (
          <div className="grid">
            <div className="card">
              <MessageSigner 
                user={user}
                onMessageSigned={addToHistory}
                onLoadingChange={setIsLoading}
              />
            </div>
            
            <div className="card">
              <MessageHistory 
                history={messageHistory}
                onClearHistory={clearHistory}
              />
            </div>
          </div>
        )}
      </main>
      
      {/* Dynamic Widget for authentication */}
      <DynamicWidget />
    </div>
  )
}

export default App
