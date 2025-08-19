import { useSyncExternalStore } from 'react'
import { MessageHistory } from '../types'

const STORAGE_KEY = 'message_history'

// Shared external store for message history so multiple components stay in sync
let historyState: MessageHistory[] = []
const listeners = new Set<() => void>()

// Initialize from localStorage once at module load
try {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) {
    historyState = JSON.parse(saved)
  }
} catch (error) {
  console.error('Failed to parse saved history:', error)
}

const emitChange = () => {
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const getSnapshot = () => historyState

export const useMessageHistory = () => {
  const history = useSyncExternalStore(subscribe, getSnapshot)

  const addToHistory = (message: string, signature: string, verification?: any) => {
    const newEntry: MessageHistory = {
      id: Date.now().toString(),
      message,
      signature,
      timestamp: Date.now(),
      verification,
    }
    historyState = [newEntry, ...historyState]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(historyState))
    emitChange()
  }

  const clearHistory = () => {
    historyState = []
    localStorage.removeItem(STORAGE_KEY)
    emitChange()
  }

  return {
    history,
    addToHistory,
    clearHistory,
  }
}
