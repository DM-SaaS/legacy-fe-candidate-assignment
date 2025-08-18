import { useState, useEffect, useCallback } from "react"
import { DynamicWalletService } from "../services/DynamicWalletService"

export const useWallet = () => {
    const [wallet, setWallet] = useState(null)
    const [isConnecting, setIsConnecting] = useState(false)
    const [error, setError] = useState(null)
    const [walletService] = useState(() => new DynamicWalletService())

    const connect = useCallback(async () => {
        setIsConnecting(true)
        setError(null)

        try {
            const connectedWallet = await walletService.connectWallet()
            setWallet(connectedWallet)
        } catch (err) {
            setError(err.message)
        } finally {
            setIsConnecting(false)
        }
    }, [walletService])

    const disconnect = useCallback(() => {
        walletService.disconnect()
        setWallet(null)
        setError(null)
    }, [walletService])

    const signMessage = useCallback(async (message) => {
        try {
            return await walletService.signMessage(message)
        } catch (err) {
            setError(err.message)
            throw err
        }
    }, [walletService])

    useEffect(() => {
        // Check if wallet is already connected
        if (typeof window.ethereum !== "undefined") {
            window.ethereum
                .request({ method: "eth_accounts" })
                .then((accounts) => {
                    if (accounts.length > 0) {
                        walletService.initializeWallet().then(() => {
                            walletService.wallet = { address: accounts[0] }
                            setWallet(walletService.wallet)
                        })
                    }
                })
                .catch(console.error)
        }
    }, [walletService])

    return { wallet, connect, disconnect, signMessage, isConnecting, error }
}
