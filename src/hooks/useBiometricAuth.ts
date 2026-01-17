"use client";
import { useState, useCallback } from "react";
import { registerPasskey, authenticateWithPasskey, bufferToBase64 } from "@/services/webauthn";

export function useBiometricAuth() {
  const [isSupported, setIsSupported] = useState<boolean>(() =>
    typeof window !== "undefined" && !!window.PublicKeyCredential
  );
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = useCallback(async (userId: string, username: string) => {
    setIsAuthenticating(true);
    setError(null);
    try {
      const credential = await registerPasskey(userId, username);
      const response = credential.response as AuthenticatorAttestationResponse;
      return {
        credentialId: bufferToBase64(credential.rawId),
        publicKey: bufferToBase64(response.getPublicKey()!),
        attestation: bufferToBase64(response.attestationObject),
      };
    } catch (err) {
      setError((err as Error).message);
      return null;
    } finally {
      setIsAuthenticating(false);
    }
  }, []);

  const authenticate = useCallback(async (credentialId: string, challenge: string) => {
    setIsAuthenticating(true);
    setError(null);
    try {
      const credential = await authenticateWithPasskey(credentialId, challenge);
      const response = credential.response as AuthenticatorAssertionResponse;
      return {
        signature: bufferToBase64(response.signature),
        authenticatorData: bufferToBase64(response.authenticatorData),
        clientDataJSON: bufferToBase64(response.clientDataJSON),
      };
    } catch (err) {
      setError((err as Error).message);
      return null;
    } finally {
      setIsAuthenticating(false);
    }
  }, []);

  return { isSupported, isAuthenticating, error, register, authenticate };
}
