import { CONFIG } from "../config/constants"

export class DynamicWalletService {
    constructor() {
        this.environmentId = CONFIG.DYNAMIC_ENV_ID
        this.baseURL = "https://app.dynamic.xyz/api"
        this.wallet = null
        this.provider = null
    }

    async initializeWallet() {
        if (typeof window.ethereum !== "undefined") {
            this.provider = window.ethereum
            return true
        }
        throw new Error("No Ethereum wallet detected. Please install MetaMask or another Web3 wallet.")
    }

    async connectWallet() {
        try {
            await this.initializeWallet()

            const accounts = await this.provider.request({
                method: "eth_requestAccounts",
            })

            if (accounts.length === 0) {
                throw new Error("No accounts available")
            }

            this.wallet = {
                address: accounts[0],
                chainId: await this.provider.request({ method: "eth_chainId" }),
            }

            this.setupEventListeners()
            return this.wallet
        } catch (error) {
            console.error("Wallet connection failed:", error)
            throw error
        }
    }

    setupEventListeners() {
        if (!this.provider) return

        this.provider.on("accountsChanged", (accounts) => {
            if (accounts.length === 0) {
                this.disconnect()
            } else {
                this.wallet = { ...this.wallet, address: accounts[0] }
            }
        })

        this.provider.on("chainChanged", (chainId) => {
            this.wallet = { ...this.wallet, chainId }
        })
    }

    async signMessage(message) {
        if (!this.wallet || !this.provider) {
            throw new Error("Wallet not connected")
        }

        try {
            const signature = await this.provider.request({
                method: "personal_sign",
                params: [this.hexEncode(message), this.wallet.address],
            })

            return signature
        } catch (error) {
            console.error("Message signing failed:", error)
            throw error
        }
    }

    hexEncode(str) {
        return (
            "0x" +
            Array.from(str)
                .map((c) => c.charCodeAt(0).toString(16).padStart(2, "0"))
                .join("")
        )
    }

    disconnect() {
        this.wallet = null
        if (this.provider) {
            this.provider.removeAllListeners("accountsChanged")
            this.provider.removeAllListeners("chainChanged")
        }
    }

    getWallet() {
        return this.wallet
    }

    isConnected() {
        return !!this.wallet
    }
}
