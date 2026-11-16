export type AuthConfigStatus =
  | { configured: true }
  | { configured: false; message: string };

function isPlaceholder(value: string) {
  return !value || value.includes("...") || value === '""' || value === "''";
}

export function getAuthConfigStatus(): AuthConfigStatus {
  const clientId = process.env.WORKOS_CLIENT_ID ?? "";
  const apiKey = process.env.WORKOS_API_KEY ?? "";
  const cookiePassword = process.env.WORKOS_COOKIE_PASSWORD ?? "";
  const redirectUri = process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI ?? "";

  if (isPlaceholder(clientId) || isPlaceholder(apiKey)) {
    return {
      configured: false,
      message:
        "WorkOS credentials are missing. Add your WORKOS_CLIENT_ID and WORKOS_API_KEY from the WorkOS dashboard to .env.local, then restart the dev server.",
    };
  }

  // Real WorkOS values have fixed prefixes; catch copied placeholders early
  if (!clientId.startsWith("client_")) {
    return {
      configured: false,
      message:
        "WORKOS_CLIENT_ID looks wrong — it should start with client_. Copy it from WorkOS dashboard → API Keys, then restart the dev server.",
    };
  }

  if (!/^sk_(test|live)_/.test(apiKey)) {
    return {
      configured: false,
      message:
        "WORKOS_API_KEY looks wrong — it should start with sk_test_ (staging) or sk_live_ (production). Copy it from WorkOS dashboard → API Keys, then restart the dev server.",
    };
  }

  if (cookiePassword.length < 32) {
    return {
      configured: false,
      message:
        "WORKOS_COOKIE_PASSWORD must be at least 32 characters. Generate one with: openssl rand -base64 32",
    };
  }

  if (!redirectUri.startsWith("http")) {
    return {
      configured: false,
      message:
        "NEXT_PUBLIC_WORKOS_REDIRECT_URI must be set (e.g. http://localhost:3000/callback) and match your WorkOS dashboard redirect URI.",
    };
  }

  return { configured: true };
}

export function isAuthConfigured() {
  return getAuthConfigStatus().configured;
}
