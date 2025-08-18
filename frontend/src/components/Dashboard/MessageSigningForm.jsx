import { useState } from "react"
import { MessageSquare, RefreshCw } from "lucide-react"
import { PRESET_MESSAGES, CONFIG } from "../../config/constants"
import { Card, CardHeader, CardTitle } from "../UI/Card"
import { Button } from "../UI/Button"

export const MessageSigningForm = ({ onSignature, isLoading }) => {
    const [message, setMessage] = useState("")
    const [customMessage, setCustomMessage] = useState("")
    const [useCustom, setUseCustom] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        const messageToSign = useCustom ? customMessage : message
        if (messageToSign.trim()) {
            onSignature(messageToSign.trim())
        }
    }

    const currentMessage = useCustom ? customMessage : message

    return (
        <Card>
            <CardHeader icon={<MessageSquare className="icon-small card-icon" />}>
                <CardTitle>Sign Message</CardTitle>
            </CardHeader>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <div className="radio-group">
                        <label className="radio-label">
                            <input
                                type="radio"
                                className="radio-input"
                                checked={!useCustom}
                                onChange={() => setUseCustom(false)}
                            />
                            <span>Preset Messages</span>
                        </label>
                        <label className="radio-label">
                            <input
                                type="radio"
                                className="radio-input"
                                checked={useCustom}
                                onChange={() => setUseCustom(true)}
                            />
                            <span>Custom Message</span>
                        </label>
                    </div>

                    {!useCustom ? (
                        <select
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="form-control"
                            required
                        >
                            <option value="" disabled>
                                Select a message to sign
                            </option>
                            {PRESET_MESSAGES.map((msg, index) => (
                                <option key={index} value={msg}>
                                    {msg}
                                </option>
                            ))}
                        </select>
                    ) : (
                        <textarea
                            value={customMessage}
                            onChange={(e) => setCustomMessage(e.target.value)}
                            placeholder="Enter your custom message to sign..."
                            className="form-control"
                            rows={3}
                            maxLength={CONFIG.MAX_MESSAGE_LENGTH}
                            required
                        />
                    )}
                </div>

                {currentMessage && (
                    <div className="message-preview">
                        <p className="message-preview-label">Preview:</p>
                        <p className="message-content">{currentMessage}</p>
                        <p className="message-meta">
                            {currentMessage.length}/{CONFIG.MAX_MESSAGE_LENGTH} characters
                        </p>
                    </div>
                )}

                <Button type="submit" disabled={!currentMessage || isLoading}>
                    {isLoading ? (
                        <>
                            <RefreshCw className="icon-small animate-spin" />
                            <span>Signing Message...</span>
                        </>
                    ) : (
                        <>
                            <MessageSquare className="icon-small" />
                            <span>Sign Message</span>
                        </>
                    )}
                </Button>
            </form>
        </Card>
    )
}
