import HeadlessEmail from './components/HeadlessEmail'
import WalletInfo from './components/WalletInfo'
import Signer from './components/Signer'
import { useDynamicContext } from '@dynamic-labs/sdk-react-core'

export default function App() {
  const { user } = useDynamicContext()
  return (
    <div className="container">
      <h2>Web3 Message Signer (Headless Dynamic)</h2>
      {!user && <HeadlessEmail />}
      {user && (<>
        <WalletInfo />
        <Signer />
      </>)}
    </div>
  )
}
