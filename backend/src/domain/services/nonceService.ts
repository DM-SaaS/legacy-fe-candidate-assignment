import { randomUUID } from "crypto";

interface NonceData {
  createdAt: number;
  used: boolean;
}

const nonces = new Map<string, NonceData>();
const EXPIRY_MS = 5 * 60 * 1000;

const cleanupInterval = setInterval(() => {
  const now = Date.now();
  for (const [key, value] of nonces) {
    if (now - value.createdAt > EXPIRY_MS) {
      nonces.delete(key);
    }
  }
}, 60 * 1000);

process.on("SIGTERM", () => {
  clearInterval(cleanupInterval);
});

process.on("SIGINT", () => {
  clearInterval(cleanupInterval);
});

export const nonceService = {
  generate(): string {
    const nonce = randomUUID();

    nonces.set(nonce, {
      createdAt: Date.now(),
      used: false,
    });

    return nonce;
  },

  validate(nonce: string): void {
    const data = nonces.get(nonce);

    if (!data) {
      throw new Error("Invalid nonce");
    }

    if (data.used) {
      throw new Error("Nonce already used");
    }

    if (Date.now() - data.createdAt > EXPIRY_MS) {
      nonces.delete(nonce);
      throw new Error("Nonce expired");
    }

    data.used = true;
  },

  extract(message: string): string {
    const match = message.match(/\[nonce:([^\]]+)\]/);
    if (!match) {
      throw new Error("No nonce found in message");
    }
    return match[1];
  },
};
