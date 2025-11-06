import { useConnectWithOtp } from "@dynamic-labs/sdk-react-core";
import { FormEventHandler } from "react";

export const Authentication = () => {
  const { connectWithEmail, verifyOneTimePassword } = useConnectWithOtp();

  const onSubmitEmailHandler: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    const email = event.currentTarget.email.value;

    await connectWithEmail(email);
  };

  const onSubmitOtpHandler: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    const otp = event.currentTarget.otp.value;

    await verifyOneTimePassword(otp);
  };

  return <div>
    <h2>Authentication</h2>
    <form key='email-form' onSubmit={onSubmitEmailHandler}>
      <input type='email' name='email' placeholder='Email' />
      <button type='submit'>Submit</button>
    </form>

    <form key='otp-form' onSubmit={onSubmitOtpHandler}>
      <input type='text' name='otp' placeholder='OTP' />
      <button type='submit'>Submit</button>
    </form>
  </div>;
};