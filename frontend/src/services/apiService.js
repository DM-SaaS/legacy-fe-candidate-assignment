import { CONFIG } from "../config/constants"

export const apiService = {
    async verifySignature(message, signature) {
        try {
            const response = await fetch(`${CONFIG.API_BASE_URL}/verify-signature`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ message, signature }),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || "Verification failed")
            }

            return await response.json()
        } catch (error) {
            console.error("Verification error:", error)
            throw error
        }
    }
}
