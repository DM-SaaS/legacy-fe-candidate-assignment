import { useDynamicContext } from "@dynamic-labs/sdk-react-core";
import { FormEvent, FormEventHandler, useState } from "react";
import { toast } from 'sonner';

interface SignedMessage {
  message: string;
  signature: string;
}

export const SignedMessages = () => {
  const { primaryWallet } = useDynamicContext();
  const [signedMessages, setSignedMessages] = useState<SignedMessage[]>([]);

  const onSubmitMessageHandler = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    const target = event.target as HTMLFormElement;
    const message = target.message.value;

    if (!primaryWallet) {
      throw new Error('No primary wallet found');
    }
    const signature = await primaryWallet.signMessage(message);

    if (!signature) {
      throw new Error('Failed to sign message');
    }
  
    const serverResponse = await fetch(`${import.meta.env.VITE_BASE_API_URL}/verify-signature`, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({ message, signature }),
    }).then(response => response.json());

    if (!serverResponse.isValid) {
      throw new Error('Invalid signature');
    }

    setSignedMessages([{ message, signature }, ...signedMessages]);
    target.reset();
  };

  return <div>
    <h2>Signed Messages</h2>
    <p><strong>Wallet Address:</strong> { primaryWallet?.address }</p>
    <form key='email-form' onSubmit={(event) => toast.promise(onSubmitMessageHandler(event), {
      loading: 'Signing message...',
      success: 'Message signed successfully',
      error: 'Failed to sign message',
    })}>
      <input type='text' name='message' placeholder='Message' />
      <button type='submit' disabled={!primaryWallet}>Submit</button>
    </form>

    <h3>Signed Messages</h3>
    <table>
      <thead>
        <tr>
          <th>Message</th>
          <th>Signature</th>
        </tr>
      </thead>
      <tbody>
        {signedMessages.map((signedMessage, index) => (
          <tr key={index}>
            <td>{signedMessage.message}</td>
            <td>{signedMessage.signature}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>;
};
