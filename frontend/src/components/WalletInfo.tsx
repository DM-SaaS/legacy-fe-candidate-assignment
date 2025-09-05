import { useDynamicContext } from '@dynamic-labs/sdk-react-core'

export default function WalletInfo() {
  const { user, primaryWallet } = useDynamicContext()
  if (!user) return null
  return (
    <div className="card">
      <h3>Connected</h3>
      <p><b>User:</b> {user.email ?? user.username}</p>
      <p><b>Wallet Address:</b> {primaryWallet?.address ?? '(none)'}</p>
    </div>
  )
}
