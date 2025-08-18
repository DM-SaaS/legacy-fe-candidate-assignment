import { User } from "lucide-react"
import { Card, CardHeader, CardTitle, CardSubtitle } from "../UI/Card"

export const WalletInfo = ({ wallet }) => {
    return (
        <Card>
            <CardHeader icon={<User className="icon-small card-icon" />}>
                <CardTitle>Wallet Information</CardTitle>
            </CardHeader>
            <CardSubtitle>Your connected wallet details</CardSubtitle>

            <div className="wallet-info">
                <div className="wallet-field">
                    <label className="wallet-label">Address</label>
                    <div className="wallet-address">{wallet.address}</div>
                </div>
            </div>
        </Card>
    )
}
