import { useState } from "react"

export const useClipboard = () => {
    const [copiedId, setCopiedId] = useState(null)

    const copyToClipboard = async (text, id) => {
        try {
            await navigator.clipboard.writeText(text)
            setCopiedId(id)
            setTimeout(() => setCopiedId(null), 2000)
        } catch (err) {
            console.error("Failed to copy:", err)
        }
    }

    return { copiedId, copyToClipboard }
}
