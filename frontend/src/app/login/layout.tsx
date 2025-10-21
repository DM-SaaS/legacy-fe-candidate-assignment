import { Outlet } from "react-router-dom";
import { NonRequireAuth } from "../../routers/authGuard";

export default function LoginLayout() {
  return (
    <NonRequireAuth>
      <main className="flex min-h-screen w-screen flex-col md:flex-row">
        <section className="w-full md:w-1/2">
          <div className="bg-white flex min-h-screen flex-col justify-between p-6 relative">
            <div className="absolute top-8 left-8">
              <h1 className="text-2xl">Web3 Message Signer & Verifier</h1>
            </div>

            <div className="flex flex-1 items-center justify-center">
              <div className="flex flex-col items-center w-full max-w-sm mx-auto">
                <div className="flex flex-col items-center mt-20">
                  <Outlet />
                </div>
              </div>
            </div>

            <div className="mt-16 text-center">
              <p className="text-gray-tint2">
                Connect your wallet using email to start signing and verifying
                messages{" "}
              </p>
            </div>
          </div>
        </section>
        <section className="hidden md:block md:w-1/2 bg-neutral-constrast">
          <div className="relative h-full w-full">
            <video
              className="absolute inset-0 h-full w-full object-cover z-10"
              src="https://cdn.prod.website-files.com/629721c1ce814027a946a7af%2F6881caae68ca25aaf9af6059_DM_WS_PhaseN_4%20%281%29-transcode.mp4"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
        </section>
      </main>
    </NonRequireAuth>
  );
}
