import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { NotFound } from '@/components/NotFound';

const renderNotFound = () => {
  return render(
    <BrowserRouter>
      <NotFound />
    </BrowserRouter>
  );
};

describe('NotFound Component', () => {
  it('should render 404 error message', () => {
    // Act
    renderNotFound();

    // Assert
    expect(screen.getByText(/404/i)).toBeInTheDocument();
    expect(screen.getByText(/not found/i)).toBeInTheDocument();
  });

  it('should provide navigation options', () => {
    // Act
    renderNotFound();

    // Assert
    // Look for navigation links or buttons
    const links = screen.getAllByRole('link');
    expect(links.length).toBeGreaterThan(0);
  });

  it('should display helpful error message', () => {
    // Act
    renderNotFound();

    // Assert
    // Should contain helpful text explaining the error
    const errorMessage = screen.getByText(/Page Not Found/i);
    expect(errorMessage).toBeInTheDocument();
  });

  it('should be accessible', () => {
    // Act
    renderNotFound();

    // Assert
    // Should have proper heading structure
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
  });
});
