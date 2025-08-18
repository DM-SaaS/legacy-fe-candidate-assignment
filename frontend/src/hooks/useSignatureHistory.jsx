import { useState, useCallback } from "react"
import { CONFIG } from "../config/constants"

export const useSignatureHistory = () => {
    const [signatures, setSignatures] = useState(() => {
        try {
            const saved = localStorage.getItem("signatureHistory")
            return saved ? JSON.parse(saved) : []
        } catch {
            return []
        }
    })

    const addSignature = useCallback((signature) => {
        const newSignature = {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            ...signature,
        }

        setSignatures((prev) => {
            const updated = [newSignature, ...prev].slice(0, CONFIG.MAX_SIGNATURES_HISTORY)
            try {
                localStorage.setItem("signatureHistory", JSON.stringify(updated))
            } catch (error) {
                console.warn("Failed to save to localStorage:", error)
            }
            return updated
        })
    }, [])

    const clearHistory = useCallback(() => {
        setSignatures([])
        try {
            localStorage.removeItem("signatureHistory")
        } catch (error) {
            console.warn("Failed to clear localStorage:", error)
        }
    }, [])

    return { signatures, addSignature, clearHistory }
}
