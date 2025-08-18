import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { useDynamicContext } from "@dynamic-labs/sdk-react-core";
import { useLocalStorage } from "usehooks-ts";
import axios from "axios";

import { Home } from ".";

jest.mock("@/components/json-viewer", () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  JSONViewer: ({ data }: any) => (
    <div data-testid="json-viewer">{JSON.stringify(data)}</div>
  ),
}));

jest.mock("@dynamic-labs/sdk-react-core", () => ({
  useDynamicContext: jest.fn(),
}));

jest.mock("usehooks-ts", () => ({
  useLocalStorage: jest.fn(),
}));

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("Home component", () => {
  const mockSignMessage = jest.fn();
  const mockSetUserHistory = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (useDynamicContext as jest.Mock).mockReturnValue({
      primaryWallet: { signMessage: mockSignMessage },
    });

    (useLocalStorage as jest.Mock).mockReturnValue([[], mockSetUserHistory]);
  });

  it("renders main sections", () => {
    render(<Home />);

    expect(screen.getByText("Signed Messages")).toBeInTheDocument();
    expect(screen.getByText(/Sign a new message/i)).toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: /Message/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Sign/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /Verify/i })).toBeDisabled();
  });

  it("enables Sign button when message is typed", () => {
    render(<Home />);
    const textbox = screen.getByRole("textbox", { name: /Message/i });
    const signButton = screen.getByRole("button", { name: /Sign/i });

    fireEvent.change(textbox, { target: { value: "Hello World" } });
    expect(signButton).not.toBeDisabled();
  });

  it("handles sign message click", async () => {
    mockSignMessage.mockResolvedValue("mock-signature");

    render(<Home />);
    const textbox = screen.getByRole("textbox", { name: /Message/i });
    fireEvent.change(textbox, { target: { value: "Hello World" } });

    const signButton = screen.getByRole("button", { name: /Sign/i });
    fireEvent.click(signButton);

    await waitFor(() => {
      expect(mockSignMessage).toHaveBeenCalledWith("Hello World");
      expect(mockSetUserHistory).toHaveBeenCalledWith(expect.any(Function));
    });
  });

  it("handles verify click and displays JSONViewer", async () => {
    const mockResponse = { valid: true };
    mockedAxios.post.mockResolvedValue({ data: mockResponse });

    render(<Home />);

    const textbox = screen.getByRole("textbox", { name: /Message/i });
    fireEvent.change(textbox, { target: { value: "Hello World" } });

    const signButton = screen.getByRole("button", { name: /Sign/i });
    mockSignMessage.mockResolvedValue("mock-signature");
    fireEvent.click(signButton);
    await waitFor(() => expect(mockSignMessage).toHaveBeenCalled());

    const verifyButton = screen.getByRole("button", { name: /Verify/i });
    fireEvent.click(verifyButton);

    await waitFor(() => {
      expect(mockedAxios.post).toHaveBeenCalledWith(
        "http://localhost:5000/signature/verify-signature",
        { message: "Hello World", signature: "mock-signature" }
      );

      expect(screen.getByTestId("json-viewer")).toHaveTextContent(
        JSON.stringify(mockResponse)
      );
    });
  });
});
