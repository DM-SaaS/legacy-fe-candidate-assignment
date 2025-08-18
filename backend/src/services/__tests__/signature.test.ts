import { verifySignature } from "../signature";
import { verifyMessage } from "ethers";

jest.mock("ethers", () => ({
  verifyMessage: jest.fn(),
}));

describe("verifySignature", () => {
  const message = "Hello world";
  const signature = "0xabcdef";
  const mockSigner = "0x1234567890abcdef1234567890abcdef12345678";

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should return valid result when signature is verified", () => {
    (verifyMessage as jest.Mock).mockReturnValue(mockSigner);

    const result = verifySignature(message, signature);

    expect(verifyMessage).toHaveBeenCalledWith(message, signature);
    expect(result).toEqual({
      isValid: true,
      signer: mockSigner,
      originalMessage: message,
    });
  });

  it("should return invalid result when verification fails", () => {
    (verifyMessage as jest.Mock).mockImplementation(() => {
      throw new Error("Invalid signature");
    });

    const result = verifySignature(message, signature);

    expect(verifyMessage).toHaveBeenCalledWith(message, signature);
    expect(result).toEqual({ isValid: false });
  });
});
