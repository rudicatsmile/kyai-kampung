const PBKDF2_PREFIX = "pbkdf2_sha256";
const PBKDF2_ITERATIONS = 100_000; // Batas maksimum native Web Crypto di Cloudflare Workers
const SALT_BYTES = 16;
const DERIVED_BITS = 256;

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex: string): Uint8Array | null {
  if (hex.length === 0 || hex.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(hex)) {
    return null;
  }
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i += 1) {
    out[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function derivePbkdf2Bits(
  password: string,
  salt: Uint8Array,
  iterations: number
): Promise<Uint8Array> {
  const encoded = new TextEncoder().encode(password);
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoded,
    { name: "PBKDF2" },
    false,
    ["deriveBits"]
  );
  const saltCopy = Uint8Array.from(salt);
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: saltCopy,
      iterations,
    },
    keyMaterial,
    DERIVED_BITS
  );
  return new Uint8Array(bits);
}

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES));
  const derived = await derivePbkdf2Bits(password, salt, PBKDF2_ITERATIONS);
  return `${PBKDF2_PREFIX}$${PBKDF2_ITERATIONS}$${bytesToHex(salt)}$${bytesToHex(derived)}`;
}

export async function verifyPassword(
  password: string,
  storedHash: string
): Promise<boolean> {
  if (!password || !storedHash) return false;

  if (storedHash.startsWith(`${PBKDF2_PREFIX}$`)) {
    const parts = storedHash.split("$");
    if (parts.length !== 4) return false;

    const iterations = Number.parseInt(parts[1] ?? "", 10);
    const salt = hexToBytes(parts[2] ?? "");
    const expected = hexToBytes(parts[3] ?? "");
    if (
      !Number.isInteger(iterations) ||
      iterations < 1 ||
      iterations > PBKDF2_ITERATIONS ||
      !salt ||
      !expected
    ) {
      return false;
    }

    const derived = await derivePbkdf2Bits(password, salt, iterations);
    return constantTimeEqual(derived, expected);
  }

  if (
    storedHash.startsWith("$2a$") ||
    storedHash.startsWith("$2b$") ||
    storedHash.startsWith("$2y$")
  ) {
    const { default: bcrypt } = await import("bcryptjs");
    return bcrypt.compare(password, storedHash);
  }

  return false;
}
