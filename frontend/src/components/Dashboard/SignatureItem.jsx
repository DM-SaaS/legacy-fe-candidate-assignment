import { CheckCircle, XCircle, Clock, Copy } from "lucide-react"
import { formatTimestamp, truncateAddress } from "../../utils/formatters"

export const SignatureItem = ({ signature: sig, copiedId, onCopy }) => {
    return (
        <div className="signature-item">
            <div className="signature-header">
                <div className="flex-1 min-w-0">
                    <p className="signature-message">{sig.message}</p>
                    <p className="signature-timestamp">{formatTimestamp(sig.timestamp)}</p>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                    {sig.verificationResult?.isValid ? (
                        <CheckCircle className="icon-small text-green-600" />
                    ) : sig.verificationResult?.isValid === false ? (
                        <XCircle className="icon-small text-red-500" />
                    ) : (
                        <Clock className="icon-small text-gray-400" />
                    )}
                </div>
            </div>

            {sig.verificationResult && (
                <div className="signature-verification">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Status:</span>
                        <span className={sig.verificationResult.isValid ? "text-green-600" : "text-red-500"}>
                            {sig.verificationResult.isValid ? "Valid" : "Invalid"}
                        </span>
                    </div>
                    {sig.verificationResult.signer && (
                        <div className="flex items-center justify-between text-sm mt-1">
                            <span className="text-gray-600">Signer:</span>
                            <div className="flex items-center space-x-1">
                                <code className="signature-code">
                                    {truncateAddress(sig.verificationResult.signer)}
                                </code>
                                <button
                                    onClick={() => onCopy(sig.verificationResult.signer, `signer-${sig.id}`)}
                                    className="copy-button"
                                    title="Copy address"
                                >
                                    {copiedId === `signer-${sig.id}` ? (
                                        <CheckCircle className="icon-small text-green-600" />
                                    ) : (
                                        <Copy className="icon-small" />
                                    )}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            <div className="signature-footer">
                <span className="text-xs text-gray-600">Signature:</span>
                <button
                    onClick={() => onCopy(sig.signature, `sig-${sig.id}`)}
                    className="copy-button"
                    title="Copy signature"
                >
                    <code className="signature-code">
                        {sig.signature.slice(0, 8)}...{sig.signature.slice(-6)}
                    </code>
                    {copiedId === `sig-${sig.id}` ? (
                        <CheckCircle className="icon-small text-green-600" />
                    ) : (
                        <Copy className="icon-small" />
                    )}
                </button>
            </div>
        </div>
    )
}
