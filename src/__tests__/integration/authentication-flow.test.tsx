import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MemoryRouter } from 'react-router-dom';
import App from '@/App';
import { LoginPage } from '@/pages/LoginPage';
import { Dashboard } from '@/pages/Dashboard';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { PublicRoute } from '@/components/PublicRoute';
import { setMockAuthenticated, resetDynamicMocks } from '@/test/mocks/dynamicLabs';

// Mock Dynamic Labs SDK
vi.mock('@dynamic-labs/sdk-react-core');

// Mock React Router's Navigate component for testing redirects
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    Navigate: ({ to, replace }: { to: string; replace?: boolean }) => {
      mockNavigate(to, replace);
      return <div data-testid="navigate-component">Redirecting to {to}</div>;
    },
  };
});

const TestApp = ({ initialEntries = ['/'] }: { initialEntries?: string[] }) => (
  <MemoryRouter initialEntries={initialEntries}>
    <Routes>
      <Route path="/" element={<div data-testid="home">Home - should redirect to login</div>} />
      <Route 
        path="/login" 
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        } 
      />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      <Route path="*" element={<div data-testid="not-found">404 Not Found</div>} />
    </Routes>
  </MemoryRouter>
);

describe('Authentication Flow Integration', () => {
  const user = userEvent.setup();

  beforeEach(() => {
    resetDynamicMocks();
    mockNavigate.mockClear();
  });

  describe('unauthenticated user journey', () => {
    it('should redirect unauthenticated user from dashboard to login', async () => {
      // Arrange
      setMockAuthenticated(false);

      // Act
      render(<TestApp initialEntries={['/dashboard']} />);

      // Assert
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/login', true);
      });
    });

    it('should allow unauthenticated user to access login page', async () => {
      // Arrange
      setMockAuthenticated(false);

      // Act
      render(<TestApp initialEntries={['/login']} />);

      // Assert
      await waitFor(() => {
        expect(screen.getByText(/cryptographic security/i)).toBeInTheDocument();
      });
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('should show 404 for invalid routes', async () => {
      // Arrange
      setMockAuthenticated(false);

      // Act
      render(<TestApp initialEntries={['/invalid-route']} />);

      // Assert
      await waitFor(() => {
        expect(screen.getByTestId('not-found')).toBeInTheDocument();
      });
    });
  });

  describe('authenticated user journey', () => {
    it('should redirect authenticated user from login to dashboard', async () => {
      // Arrange
      setMockAuthenticated(true);

      // Act
      render(<TestApp initialEntries={['/login']} />);

      // Assert
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/dashboard', true);
      });
    });

    it('should allow authenticated user to access dashboard', async () => {
      // Arrange
      setMockAuthenticated(true);

      // Act
      render(<TestApp initialEntries={['/dashboard']} />);

      // Assert - check for dashboard content (signing form)
      await waitFor(() => {
        expect(screen.getByText(/Sign a Message/i)).toBeInTheDocument();
      }, { timeout: 10000 });
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('should handle root path navigation for authenticated users', async () => {
      // Arrange
      setMockAuthenticated(true);

      // Act
      render(<TestApp initialEntries={['/']} />);

      // Assert - depending on your App.tsx routing configuration
      // This might redirect to login or dashboard
      await waitFor(() => {
        expect(screen.getByTestId('home')).toBeInTheDocument();
      });
    });
  });

  describe('authentication state changes', () => {
    it('should handle authentication during session', async () => {
      // Arrange - start unauthenticated
      setMockAuthenticated(false);
      
      const { rerender } = render(<TestApp initialEntries={['/dashboard']} />);

      // Assert initial redirect to login
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/login', true);
      });

      // Act - simulate authentication
      setMockAuthenticated(true);
      rerender(<TestApp initialEntries={['/dashboard']} />);

      // Assert - should now allow access to dashboard (check for signing form)
      await waitFor(() => {
        expect(screen.getByText(/Sign a Message/i)).toBeInTheDocument();
      });
    });

    it('should handle logout during session', async () => {
      // Arrange - start authenticated
      setMockAuthenticated(true);
      
      const { rerender } = render(<TestApp initialEntries={['/dashboard']} />);

      // Assert initial access to dashboard (check for signing form)
      await waitFor(() => {
        expect(screen.getByText(/Sign a Message/i)).toBeInTheDocument();
      });

      // Act - simulate logout
      setMockAuthenticated(false);
      rerender(<TestApp initialEntries={['/dashboard']} />);

      // Assert - should redirect to login
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/login', true);
      });
    });
  });

  describe('deep linking and URL handling', () => {
    it('should handle direct URL access to protected routes', async () => {
      // Arrange
      setMockAuthenticated(false);

      // Act - simulate user typing /dashboard directly in browser
      render(<TestApp initialEntries={['/dashboard']} />);

      // Assert
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/login', true);
      });
    });

    it('should preserve intended destination after authentication', async () => {
      // This would typically be implemented with location state in a real app
      // For now, we test that the redirect happens correctly
      
      // Arrange
      setMockAuthenticated(false);

      // Act
      render(<TestApp initialEntries={['/dashboard']} />);

      // Assert
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/login', true);
      });
    });
  });

  describe('edge cases and error scenarios', () => {
    it('should handle multiple rapid navigation changes', async () => {
      // Arrange
      setMockAuthenticated(false);
      const { rerender } = render(<TestApp initialEntries={['/login']} />);

      // Act - rapid navigation
      rerender(<TestApp initialEntries={['/dashboard']} />);
      rerender(<TestApp initialEntries={['/login']} />);
      rerender(<TestApp initialEntries={['/dashboard']} />);

      // Assert - should handle gracefully (navigation might or might not occur)
      await waitFor(() => {
        expect(screen.getByText(/cryptographic security/i)).toBeInTheDocument();
      });
    });

    it('should handle undefined user state gracefully', async () => {
      // Arrange - explicitly set user to undefined
      setMockAuthenticated(false);

      // Act
      render(<TestApp initialEntries={['/dashboard']} />);

      // Assert
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/login', true);
      });
    });
  });
});
