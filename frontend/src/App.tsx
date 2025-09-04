import { useRoutes } from "react-router-dom";
import routes from "./router";

export default function App() {
  const content = useRoutes(routes);

  return (
    <div
      className="w-full min-h-screen bg-blue-500 bg-cover bg-center p-4"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80')",
      }}
    >
      <header className="flex flex-col items-center mb-6">
        {/* Example SVG icon (Heroicons) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-12 w-12 text-white mb-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M12 20a8 8 0 100-16 8 8 0 000 16z"
          />
        </svg>
        <h1 className="text-3xl font-bold text-center text-white drop-shadow-lg">
          Task: Web3 Message Signer & Verifier
        </h1>
      </header>

      <main className="flex-1">{content}</main>

      <footer className="text-center text-sm text-gray-100 mt-8">
        <img
          src="https://www.dynamic.xyz/_next/static/media/logo.3b1e3e7c.svg"
          alt="Dynamic Logo"
          className="mx-auto mb-2 h-6"
        />
        <a
          href="https://www.dynamic.xyz"
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          DYNAMIC
        </a>
      </footer>
    </div>
  );
}