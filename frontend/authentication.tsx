import { useConnectWithOtp } from "@dynamic-labs/sdk-react-core";
import { FormEventHandler, useState } from "react";

export const Authentication = () => {
  const { connectWithEmail, verifyOneTimePassword } = useConnectWithOtp();
  const [emailSent, setEmailSent] = useState(false);
  const [email, setEmail] = useState("");

  const onSubmitEmailHandler: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    const emailValue = event.currentTarget.email.value;
    setEmail(emailValue);

    await connectWithEmail(emailValue);
    setEmailSent(true);
  };

  const onSubmitOtpHandler: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    const otp = event.currentTarget.otp.value;

    await verifyOneTimePassword(otp);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              Welcome
            </h2>
            <p className="text-slate-600 text-sm">
              {emailSent 
                ? "We've sent a verification code to your email" 
                : "Sign in to continue to your account"}
            </p>
            {emailSent && (
              <p className="text-slate-500 text-xs mt-1">
                {email}
              </p>
            )}
          </div>

          {!emailSent ? (
            /* Email Form */
            <form key='email-form' onSubmit={onSubmitEmailHandler} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                  Email address
                </label>
                <input
                  id="email"
                  type='email'
                  name='email'
                  placeholder='you@example.com'
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-900 placeholder:text-slate-400 bg-white"
                  required
                />
              </div>
              <button
                type='submit'
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Continue with Email
              </button>
            </form>
          ) : (
            /* OTP Form */
            <form key='otp-form' onSubmit={onSubmitOtpHandler} className="space-y-4">
              <div>
                <label htmlFor="otp" className="block text-sm font-medium text-slate-700 mb-2">
                  Verification code
                </label>
                <input
                  id="otp"
                  type='text'
                  name='otp'
                  placeholder='Enter 6-digit code'
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-900 placeholder:text-slate-400 bg-white text-center tracking-widest text-lg font-mono"
                  required
                  maxLength={6}
                  autoFocus
                />
              </div>
              <button
                type='submit'
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
              >
                Verify Code
              </button>
              <button
                type='button'
                onClick={() => setEmailSent(false)}
                className="w-full text-slate-600 hover:text-slate-800 text-sm font-medium py-2 transition-colors duration-200"
              >
                ← Back to email
              </button>
            </form>
          )}
        </div>

        {/* Footer note */}
        <p className="mt-6 text-center text-xs text-slate-500">
          Secure authentication powered by Dynamic
        </p>
      </div>
    </div>
  );
};