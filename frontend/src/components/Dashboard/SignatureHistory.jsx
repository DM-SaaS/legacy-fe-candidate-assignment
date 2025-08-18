import { Clock, Trash2 } from "lucide-react"
import { useClipboard } from "../../hooks/useClipboard"
import { Card, CardTitle } from "../UI/Card"
import { SignatureItem } from "./SignatureItem"

export const SignatureHistory = ({ signatures, onClear }) => {
    const { copiedId, copyToClipboard } = useClipboard()

    if (signatures.length === 0) {
        return (
            <Card>
                <div className="empty-state">
                    <Clock className="empty-state-icon" />
                    <h3 className="empty-state-title">No signatures yet</h3>
                    <p className="empty-state-description">Sign your first message to see it here</p>
                </div>
            </Card>
        )
    }

    return (
        <Card>
            <div className="flex items-center justify-between mb-4">
                <CardTitle className="flex items-center space-x-2">
                    <Clock className="icon-small card-icon" />
                    <span>Signature History</span>
                </CardTitle>
                <button onClick={onClear} className="copy-button" title="Clear history">
                    <Trash2 className="icon-small" />
                </button>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
                {signatures.map((sig) => (
                    <SignatureItem
                        key={sig.id}
                        signature={sig}
                        copiedId={copiedId}
                        onCopy={copyToClipboard}
                    />
                ))}
            </div>
        </Card>
    )
}
