# passkey-auth

Demonstrates WebAuthn / Passkey registration and authentication using the PublicKeyCredential API, with a Next.js API route for server-side credential verification.

## Web APIs Used

| API | Chrome | Firefox | Safari | Edge |
|-----|--------|---------|--------|------|
| WebAuthn (L2) | 67+ | 60+ | 14+ | 18+ |
| Conditional UI (autofill) | 108+ | ❌ | 16+ | 108+ |
| Passkeys (cross-device) | 108+ | ❌ | 16+ | 108+ |
| Platform Authenticator | macOS/iOS/Win | Win Hello only | Touch/Face ID | Win Hello |

## How to Run

```bash
npm install
npm run dev   # http://localhost:3000
```

Passkeys require HTTPS. For cross-device testing use ngrok or similar.
