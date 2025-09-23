import SecureLS from 'secure-ls'

// Initialize secure local storage with AES encryption
const secureLS = new SecureLS({
  encodingType: 'aes',
  encryptionSecret: import.meta.env.VITE_STORAGE_ENCRYPTION_KEY || 'web3-message-signer-default-key-2024',
  isCompression: true
})

// Storage keys
const STORAGE_KEYS = {
  MESSAGE_HISTORY: 'messageHistory',
  USER_PREFERENCES: 'userPreferences'
}

/**
 * Secure storage utility for encrypted local storage
 */
export const secureStorage = {
  /**
   * Set data in secure storage
   * @param {string} key - Storage key
   * @param {any} data - Data to store
   */
  set: (key, data) => {
    try {
      secureLS.set(key, data)
      return true
    } catch (error) {
      console.error('Error setting secure storage:', error)
      return false
    }
  },

  /**
   * Get data from secure storage
   * @param {string} key - Storage key
   * @param {any} defaultValue - Default value if key doesn't exist
   * @returns {any} Stored data or default value
   */
  get: (key, defaultValue = null) => {
    try {
      return secureLS.get(key) || defaultValue
    } catch (error) {
      console.error('Error getting secure storage:', error)
      return defaultValue
    }
  },

  /**
   * Remove data from secure storage
   * @param {string} key - Storage key
   */
  remove: (key) => {
    try {
      secureLS.remove(key)
      return true
    } catch (error) {
      console.error('Error removing secure storage:', error)
      return false
    }
  },

  /**
   * Clear all secure storage
   */
  clear: () => {
    try {
      secureLS.removeAll()
      return true
    } catch (error) {
      console.error('Error clearing secure storage:', error)
      return false
    }
  },

  /**
   * Check if key exists in secure storage
   * @param {string} key - Storage key
   * @returns {boolean} True if key exists
   */
  has: (key) => {
    try {
      return secureLS.get(key) !== null
    } catch (error) {
      console.error('Error checking secure storage:', error)
      return false
    }
  },

  /**
   * Get all keys from secure storage
   * @returns {string[]} Array of all storage keys
   */
  getAllKeys: () => {
    try {
      return secureLS.getAllKeys()
    } catch (error) {
      console.error('Error getting all keys from secure storage:', error)
      return []
    }
  }
}

/**
 * Message history specific storage functions
 */
export const messageHistoryStorage = {
  /**
   * Save message history to secure storage
   * @param {Array} history - Message history array
   */
  save: (history) => {
    return secureStorage.set(STORAGE_KEYS.MESSAGE_HISTORY, history)
  },

  /**
   * Load message history from secure storage
   * @returns {Array} Message history array
   */
  load: () => {
    const history = secureStorage.get(STORAGE_KEYS.MESSAGE_HISTORY, [])
    
    // Validate that the loaded data is an array
    if (!Array.isArray(history)) {
      console.warn('Invalid message history format, returning empty array')
      return []
    }
    
    return history
  },

  /**
   * Clear message history from secure storage
   */
  clear: () => {
    return secureStorage.remove(STORAGE_KEYS.MESSAGE_HISTORY)
  },

  /**
   * Add a single message to history
   * @param {Object} message - Message object to add
   */
  addMessage: (message) => {
    const history = messageHistoryStorage.load()
    const newHistory = [message, ...history]
    
    // Keep only the last 100 messages to prevent storage bloat
    const trimmedHistory = newHistory.slice(0, 100)
    
    return messageHistoryStorage.save(trimmedHistory)
  }
}

/**
 * User preferences storage functions
 */
export const userPreferencesStorage = {
  /**
   * Save user preferences
   * @param {Object} preferences - User preferences object
   */
  save: (preferences) => {
    return secureStorage.set(STORAGE_KEYS.USER_PREFERENCES, preferences)
  },

  /**
   * Load user preferences
   * @returns {Object} User preferences object
   */
  load: () => {
    return secureStorage.get(STORAGE_KEYS.USER_PREFERENCES, {
      theme: 'light',
      autoSign: false,
      showAdvanced: false
    })
  },

  /**
   * Clear user preferences
   */
  clear: () => {
    return secureStorage.remove(STORAGE_KEYS.USER_PREFERENCES)
  }
}

export default secureStorage
