import { render, screen, fireEvent } from "@testing-library/react";
import { useErrorBoundary } from "react-error-boundary";

import { Error } from ".";

jest.mock("../logo", () => ({
  Logo: () => <div data-testid="mock-logo">Logo</div>,
}));

jest.mock("react-error-boundary", () => ({
  useErrorBoundary: jest.fn(),
}));

describe("Error component", () => {
  const mockResetBoundary = jest.fn();

  beforeEach(() => {
    (useErrorBoundary as jest.Mock).mockReturnValue({
      resetBoundary: mockResetBoundary,
    });
    jest.clearAllMocks();
  });

  it("renders the logo and error message", () => {
    render(<Error />);

    expect(screen.getByTestId("mock-logo")).toBeInTheDocument();
    expect(
      screen.getByText("Woops! Something went wrong.")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /try again/i })
    ).toBeInTheDocument();
  });

  it("calls resetBoundary when Try Again is clicked", () => {
    render(<Error />);

    fireEvent.click(screen.getByRole("button", { name: /try again/i }));

    expect(mockResetBoundary).toHaveBeenCalledTimes(1);
  });
});
