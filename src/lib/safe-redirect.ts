/**
 * Only allow same-origin relative paths as post-login redirects
 * to prevent open-redirect attacks (e.g. `?redirect=https://evil.com` or `//evil.com`).
 */
export function getSafeRedirect(redirect: string | undefined, fallback = '/dashboard'): string {
  // Browsers treat "/\evil.com" like "//evil.com"
  if (!redirect?.startsWith('/') || redirect.startsWith('//') || redirect.startsWith('/\\')) {
    return fallback
  }
  return redirect
}
