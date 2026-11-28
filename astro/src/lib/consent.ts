/**
 * The visitor's answer to the analytics prompt, stored exactly like the Next.js version
 * (src/lib/consent.ts) so an answer given on one carries over to the other.
 */
export type ConsentChoice = "granted" | "denied";

const STORAGE_KEY = "analytics-consent";
const CONSENT_VERSION = 1;
/** Consent is asked for again after a year, as German regulators recommend. */
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
const CHANGE_EVENT = "consentchange";

let memoryFallback: ConsentChoice | null = null;

export function readConsent(): ConsentChoice | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return memoryFallback;
    const stored = JSON.parse(raw) as { choice?: unknown; version?: unknown; decidedAt?: unknown };
    const valid =
      (stored.choice === "granted" || stored.choice === "denied") &&
      stored.version === CONSENT_VERSION &&
      typeof stored.decidedAt === "number" &&
      Date.now() - stored.decidedAt < MAX_AGE_MS;
    return valid ? (stored.choice as ConsentChoice) : null;
  } catch {
    return memoryFallback;
  }
}

/** Records an answer, or clears it with null so the prompt is shown again. */
export function setConsent(choice: ConsentChoice | null) {
  try {
    if (choice) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ choice, version: CONSENT_VERSION, decidedAt: Date.now() })
      );
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    memoryFallback = choice;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function onConsentChange(listener: () => void) {
  window.addEventListener(CHANGE_EVENT, listener);
  // Keeps other open tabs in step.
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) listener();
  });
}
