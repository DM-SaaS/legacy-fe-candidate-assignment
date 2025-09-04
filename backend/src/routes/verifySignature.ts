import { Router } from "express";
import { verifyMessage, getAddress } from "ethers";
import { SignatureBody } from "../types";

export const router = Router();

/**
 * @route POST /verify-signature
 * @desc Verifies a signed message using ethers.js
 * @body { message: string, signature: string }
 * @returns { isValid: boolean, signerAddress: string | null, message: string | null, error?: string }
 */
router.post("/verify-signature", (req, res) => {
  const { message, signature } = req.body as SignatureBody;

  // Validate request payload
  if (
    !message ||
    !signature ||
    typeof message !== "string" ||
    typeof signature !== "string"
  ) {
    return res.status(400).json({
      isValid: false,
      signerAddress: null,
      message: null,
      error: "Invalid payload",
    });
  }

  try {
    // Recover signer address from message and signature
    const recoveredAddress = verifyMessage(message, signature); // ethers v6: returns address
    const signerAddress = getAddress(recoveredAddress); // checksum address

    // Return verification result
    return res.json({
      isValid: true,
      signerAddress,
      message,
    });
  } catch (error: any) {
    // Handle verification errors
    return res.json({
      isValid: false,
      signerAddress: null,
      message,
      error: error?.message ?? "Verification failed",
    });
  }
});