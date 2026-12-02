/** Where the landing page sends people. Sign-up moved to /signup on 2026-11-29; /auth/signup still redirects. */
export const APP_URL = 'https://app.blickstra.com'
export const SIGNUP_URL = `${APP_URL}/signup`
export const LOGIN_URL = `${APP_URL}/auth/login`
export const SITE_URL = 'https://blickstra.com'

/** Resolve a message-file href keyword ('signup' | 'login') to a URL; anything else passes through. */
export function resolveHref(href: string): string {
  if (href === 'signup') return SIGNUP_URL
  if (href === 'login') return LOGIN_URL
  if (href === 'contact') return '#contact'
  return href
}
