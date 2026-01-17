export function bufferToBase64(buffer: ArrayBuffer): string {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)));
}

export function base64ToBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

export async function registerPasskey(userId: string, username: string): Promise<PublicKeyCredential> {
  const challenge = crypto.getRandomValues(new Uint8Array(32));

  const credential = await navigator.credentials.create({
    publicKey: {
      challenge,
      rp: { name: "Treasury", id: window.location.hostname },
      user: { id: new TextEncoder().encode(userId), name: username, displayName: username },
      pubKeyCredParams: [
        { alg: -7, type: "public-key" },   // ES256
        { alg: -257, type: "public-key" }, // RS256
      ],
      authenticatorSelection: {
        authenticatorAttachment: "platform",
        userVerification: "required",
        residentKey: "preferred",
      },
      timeout: 60_000,
      attestation: "none",
    },
  }) as PublicKeyCredential;

  return credential;
}

export async function authenticateWithPasskey(credentialId: string, challenge: string): Promise<PublicKeyCredential> {
  return navigator.credentials.get({
    publicKey: {
      challenge: base64ToBuffer(challenge),
      allowCredentials: [{ id: base64ToBuffer(credentialId), type: "public-key" }],
      userVerification: "required",
      timeout: 60_000,
    },
  }) as Promise<PublicKeyCredential>;
}
