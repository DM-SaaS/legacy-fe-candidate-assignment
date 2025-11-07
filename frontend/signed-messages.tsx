import { useDynamicContext } from "@dynamic-labs/sdk-react-core";
import { FormEventHandler, useState } from "react";

interface SignedMessage {
  message: string;
  signature: string;
}

export const SignedMessages = () => {
  const { primaryWallet } = useDynamicContext();
  const [signedMessages, setSignedMessages] = useState<SignedMessage[]>([]);

  const onSubmitMessageHandler: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    const message = event.currentTarget.message.value;

    if (!primaryWallet) {
      return;
    }
    const signature = await primaryWallet.signMessage(message);

    if (!signature) {
      return;
    }
  
    const serverResponse = await fetch(`${import.meta.env.VITE_BASE_API_URL}/verify-signature`, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({ message, signature }),
    });

    const data = await serverResponse.json();

    if (!data.isValid) {
      return;
    }

    setSignedMessages([{ message, signature }, ...signedMessages]);
    event.currentTarget.reset();
  };

  return <div>
    <h2>Signed Messages</h2>
    <p><strong>Wallet Address:</strong> { primaryWallet?.address }</p>
    <form key='email-form' onSubmit={onSubmitMessageHandler}>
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
