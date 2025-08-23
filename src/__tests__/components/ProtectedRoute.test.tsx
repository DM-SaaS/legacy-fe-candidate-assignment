import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { setMockAuthenticated, resetDynamicMocks } from '@/test/mocks/dynamicLabs';

// Mock React Router's Navigate component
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

// Mock Dynamic Labs SDK
vi.mock('@dynamic-labs/sdk-react-core');

const TestChild = () => <div data-testid="protected-content">Protected Content</div>;

const renderProtectedRoute = () => {
  return render(
    <BrowserRouter>
      <ProtectedRoute>
        <TestChild />
      </ProtectedRoute>
    </BrowserRouter>
  );
};

describe('ProtectedRoute Component', () => {
  beforeEach(() => {
    resetDynamicMocks();
    mockNavigate.mockClear();
  });

  describe('when user is authenticated', () => {
    it('should render children for authenticated users', () => {
      setMockAuthenticated(true);
      renderProtectedRoute();
      expect(screen.getByTestId('protected-content')).toBeInTheDocument();
      expect(screen.getByText('Protected Content')).toBeInTheDocument();
    });

    it('should not redirect when user is authenticated', () => {
      setMockAuthenticated(true);
      renderProtectedRoute();
      expect(mockNavigate).not.toHaveBeenCalled();
      expect(screen.queryByTestId('navigate-component')).not.toBeInTheDocument();
    });
  });

  describe('when user is not authenticated', () => {
    it('should redirect unauthenticated users to login', () => {
      // Arrange
      setMockAuthenticated(false);
      renderProtectedRoute();
      expect(mockNavigate).toHaveBeenCalledWith('/login', true);
      expect(screen.getByTestId('navigate-component')).toBeInTheDocument();
      expect(screen.getByText('Redirecting to /login')).toBeInTheDocument();
    });

    it('should not render children for unauthenticated users', () => {
      setMockAuthenticated(false);
      renderProtectedRoute();
      expect(screen.queryByTestId('protected-content')).not.toBeInTheDocument();
      expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    });
  });

  describe('edge cases', () => {
    it('should handle null user gracefully', () => {
      // Arrange
      setMockAuthenticated(false);

      // Act
      renderProtectedRoute();

      // Assert
      expect(mockNavigate).toHaveBeenCalledWith('/login', true);
      expect(screen.queryByTestId('protected-content')).not.toBeInTheDocument();
    });

    it('should handle undefined user gracefully', () => {
      setMockAuthenticated(false);
      renderProtectedRoute();
      expect(mockNavigate).toHaveBeenCalledWith('/login', true);
      expect(screen.queryByTestId('protected-content')).not.toBeInTheDocument();
    });
  });
});
