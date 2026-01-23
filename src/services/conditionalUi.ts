export async function isConditionalUiSupported(): Promise<boolean> {
  if (typeof PublicKeyCredential === "undefined") return false;
  if (!("isConditionalMediationAvailable" in PublicKeyCredential)) return false;
  return PublicKeyCredential.isConditionalMediationAvailable();
}

interface PublicKeyCredentialRequestOptionsJSON
  extends Omit<PublicKeyCredentialRequestOptions, "challenge" | "allowCredentials"> {
  challenge: string;
  allowCredentials?: Array<{ id: string; type: string; transports?: AuthenticatorTransport[] }>;
}

function base64urlToBuffer(base64url: string): ArrayBuffer {
  const base64 = base64url.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64);
  const buffer = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) buffer[i] = binary.charCodeAt(i);
  return buffer.buffer;
}

function parseRequestOptions(
  json: PublicKeyCredentialRequestOptionsJSON,
): PublicKeyCredentialRequestOptions {
  return {
    ...json,
    challenge: base64urlToBuffer(json.challenge as unknown as string),
    allowCredentials: (json.allowCredentials ?? []).map((c) => ({
      ...c,
      id: base64urlToBuffer(c.id as unknown as string),
    })),
  };
}

/**
 * Starts a conditional (autofill-assisted) WebAuthn assertion.
 * Input must have autocomplete="username webauthn".
 * Chrome 108+, Safari 16+; Firefox not supported.
 */
export async function startConditionalAssertion(
  options: PublicKeyCredentialRequestOptionsJSON,
  signal: AbortSignal,
): Promise<PublicKeyCredential | null> {
  const supported = await isConditionalUiSupported();
  if (!supported) return null;

  return navigator.credentials.get({
    publicKey: parseRequestOptions(options),
    mediation: "conditional" as CredentialMediationRequirement,
    signal,
  }) as Promise<PublicKeyCredential | null>;
}
