import { verifyMessage } from "ethers";

export const verifySignature = (message: string, signature: string) => {
  try {
    const signer = verifyMessage(message, signature);

    return {
      isValid: true,
      signer,
      originalMessage: message,
    };
  } catch (e) {
    return {
      isValid: false,
    };
  }
};
