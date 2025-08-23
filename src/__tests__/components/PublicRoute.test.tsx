import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { PublicRoute } from '@/components/PublicRoute';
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

const TestChild = () => <div data-testid="public-content">Login Page Content</div>;

const renderPublicRoute = () => {
  return render(
    <BrowserRouter>
      <PublicRoute>
        <TestChild />
      </PublicRoute>
    </BrowserRouter>
  );
};

describe('PublicRoute Component', () => {
  beforeEach(() => {
    resetDynamicMocks();
    mockNavigate.mockClear();
  });

  describe('when user is not authenticated', () => {
    it('should render children for unauthenticated users', () => {
      // Arrange
      setMockAuthenticated(false);

      // Act
      renderPublicRoute();

      // Assert
      expect(screen.getByTestId('public-content')).toBeInTheDocument();
      expect(screen.getByText('Login Page Content')).toBeInTheDocument();
    });

    it('should not redirect when user is not authenticated', () => {
      // Arrange
      setMockAuthenticated(false);

      // Act
      renderPublicRoute();

      // Assert
      expect(mockNavigate).not.toHaveBeenCalled();
      expect(screen.queryByTestId('navigate-component')).not.toBeInTheDocument();
    });
  });

  describe('when user is authenticated', () => {
    it('should redirect authenticated users to dashboard', () => {
      // Arrange
      setMockAuthenticated(true);

      // Act
      renderPublicRoute();

      // Assert
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard', true);
      expect(screen.getByTestId('navigate-component')).toBeInTheDocument();
      expect(screen.getByText('Redirecting to /dashboard')).toBeInTheDocument();
    });

    it('should not render children for authenticated users', () => {
      // Arrange
      setMockAuthenticated(true);

      // Act
      renderPublicRoute();

      // Assert
      expect(screen.queryByTestId('public-content')).not.toBeInTheDocument();
      expect(screen.queryByText('Login Page Content')).not.toBeInTheDocument();
    });
  });

  describe('edge cases', () => {
    it('should handle user state changes correctly', () => {
      // Arrange - start unauthenticated
      setMockAuthenticated(false);
      const { rerender } = renderPublicRoute();

      // Assert initial state
      expect(screen.getByTestId('public-content')).toBeInTheDocument();
      expect(mockNavigate).not.toHaveBeenCalled();

      // Act - simulate authentication
      setMockAuthenticated(true);
      rerender(
        <BrowserRouter>
          <PublicRoute>
            <TestChild />
          </PublicRoute>
        </BrowserRouter>
      );

      // Assert redirect happens
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard', true);
    });

    it('should handle null user gracefully', () => {
      // Arrange
      setMockAuthenticated(false);

      // Act
      renderPublicRoute();

      // Assert
      expect(screen.getByTestId('public-content')).toBeInTheDocument();
      expect(mockNavigate).not.toHaveBeenCalled();
    });
  });
});
