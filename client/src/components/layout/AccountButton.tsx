import React from 'react';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import Button from '../ui/Button';
import Identicon from '../ui/Identicon';

interface AccountButtonProps {
  openAuth: () => void;
  openPanel: () => void;
}

const AccountButton: React.FC<AccountButtonProps> = ({ openAuth, openPanel }) => {
  const { primaryWallet, user } = useDynamicContext();
  const address = primaryWallet?.address;
  const label = address
    ? `${address.slice(0, 6)}...${address.slice(-4)}`
    : user?.email || 'Connect';
  const variant = address || user ? 'secondary' : 'primary';
  const handleClick = () => {
    address || user ? openPanel() : openAuth();
  };
  return (
    <Button onClick={handleClick} size="sm" variant={variant} className="px-3 flex items-center">
      {address && <Identicon address={address} size={18} className="shrink-0 mr-2" />}
      {label}
    </Button>
  );
};

export default AccountButton;
