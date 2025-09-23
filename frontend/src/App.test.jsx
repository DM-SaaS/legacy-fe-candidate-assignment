import React from 'react'
import { render, screen } from '@testing-library/react'
import { vi } from 'vitest'
import App from './App.jsx'

// Mock Dynamic.xyz context
vi.mock('@dynamic-labs/sdk-react-core', () => ({
  DynamicContextProvider: ({ children }) => <div data-testid="dynamic-provider">{children}</div>,
  useDynamicContext: () => ({
    user: null,
    isAuthenticated: false,
    handleLogIn: vi.fn(),
    handleLogOut: vi.fn(),
    primaryWallet: null,
  }),
}))

// Mock axios for API calls
vi.mock('axios', () => ({
  default: {
    post: vi.fn(),
  },
}))

// Mock secure storage
vi.mock('./utils/secureStorage.js', () => ({
  messageHistoryStorage: {
    load: vi.fn(() => []),
    save: vi.fn(),
    clear: vi.fn(),
    addMessage: vi.fn()
  }
}))

describe('App Component', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear()
  })

  it('renders without crashing', () => {
    render(<App />)
    expect(screen.getByTestId('dynamic-provider')).toBeInTheDocument()
  })

  it('shows sign in card when not authenticated', () => {
    render(<App />)
    expect(screen.getByText('Welcome to Web3 Message Signer')).toBeInTheDocument()
    expect(screen.getByText('Sign In with Dynamic')).toBeInTheDocument()
  })
})
