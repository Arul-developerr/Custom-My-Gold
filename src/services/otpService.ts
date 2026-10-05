/**
 * OTP Service — Mock Implementation
 *
 * All OTP business logic is centralized here so the UI never contains
 * verification logic directly. When a real backend is available,
 * replace the implementations below without touching any UI code.
 */

/** Development OTP — change this single constant to update the mock code. */
const MOCK_OTP = "123456";

/** Simulated network delay (ms). */
const NETWORK_DELAY = 700;

// ─── Send OTP ────────────────────────────────────────────────────────

export async function sendOtp(
  _destination: string
): Promise<{ success: boolean }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // In production this would call a real SMS/email API.
      // For the frontend demo we always succeed.
      resolve({ success: true });
    }, NETWORK_DELAY);
  });
}

// ─── Verify OTP ──────────────────────────────────────────────────────

export async function verifyOtp(
  code: string
): Promise<{ success: boolean; error?: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (code === MOCK_OTP) {
        resolve({ success: true });
      } else {
        resolve({
          success: false,
          error: "Incorrect verification code. Please try again.",
        });
      }
    }, NETWORK_DELAY);
  });
}

// ─── Masking Utilities ───────────────────────────────────────────────

/**
 * Masks an email address for display.
 * john.doe@gmail.com → j*******@gmail.com
 */
export function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!domain) return email;
  if (local.length <= 1) return `${local}***@${domain}`;
  return `${local[0]}${"*".repeat(Math.max(3, local.length - 1))}@${domain}`;
}

/**
 * Masks a phone number for display.
 * +91 9876543210  → +91 ******3210
 * 9876543210      → ******3210
 */
export function maskPhone(phone: string): string {
  // Strip spaces to work with the raw digits
  const stripped = phone.replace(/\s/g, "");
  const last4 = stripped.slice(-4);
  const prefix = stripped.slice(0, -4);

  // Reconstruct: show country-code portion normally, mask the middle
  if (prefix.startsWith("+")) {
    // e.g. "+919876" → "+91" (country code) + masked middle
    const cc = prefix.slice(0, prefix.length <= 3 ? prefix.length : 3);
    const maskedLen = stripped.length - cc.length - 4;
    return `${cc} ${"*".repeat(Math.max(4, maskedLen))}${last4}`;
  }

  return `${"*".repeat(Math.max(4, prefix.length))}${last4}`;
}

// ─── Verification Method Detection ──────────────────────────────────

export type VerificationMethod = "email" | "phone";

/**
 * Determines whether an identifier looks like an email or phone number.
 */
export function detectVerificationMethod(
  identifier: string
): VerificationMethod {
  if (identifier.includes("@")) return "email";
  return "phone";
}

/**
 * Returns the appropriately masked version of the identifier.
 */
export function maskIdentifier(identifier: string): string {
  return detectVerificationMethod(identifier) === "email"
    ? maskEmail(identifier)
    : maskPhone(identifier);
}
