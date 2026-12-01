/** Decodes the payload of a JWT without verifying it (display purposes only). */
export function parseJwt(token: string): Record<string, unknown> | null {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
}

/** Best-effort display name from a Keycloak access token. */
export function getDisplayName(token: string | undefined): string | undefined {
  if (!token) return undefined;
  const payload = parseJwt(token);
  const name = payload?.name ?? payload?.preferred_username;
  return typeof name === "string" ? name : undefined;
}
