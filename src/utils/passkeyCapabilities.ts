export interface PasskeyCapabilities {
  webAuthnSupported: boolean;
  platformAuthenticatorAvailable: boolean;
  conditionalUiSupported: boolean;
  crossDeviceSupported: boolean;
}

export async function detectPasskeyCapabilities(): Promise<PasskeyCapabilities> {
  if (typeof window === "undefined" || typeof PublicKeyCredential === "undefined") {
    return {
      webAuthnSupported: false,
      platformAuthenticatorAvailable: false,
      conditionalUiSupported: false,
      crossDeviceSupported: false,
    };
  }

  const [platformAuthAvail, conditionalUiAvail] = await Promise.all([
    PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().catch(() => false),
    "isConditionalMediationAvailable" in PublicKeyCredential
      ? (PublicKeyCredential as typeof PublicKeyCredential & {
          isConditionalMediationAvailable: () => Promise<boolean>;
        })
          .isConditionalMediationAvailable()
          .catch(() => false)
      : Promise.resolve(false),
  ]);

  return {
    webAuthnSupported: true,
    platformAuthenticatorAvailable: platformAuthAvail,
    conditionalUiSupported: conditionalUiAvail,
    crossDeviceSupported: true,
  };
}
