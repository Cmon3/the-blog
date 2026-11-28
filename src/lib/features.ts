/**
 * Feature flag for personal portfolio content (CV, about, blog, personal links,
 * tech stack). Defaults to `false` so cmonworks.com runs strictly as a neutral
 * product studio / MVP lab.
 *
 * Set `PERSONAL_PORTFOLIO=true` in the environment to re-enable the personal
 * portfolio (e.g. when deploying on a dedicated personal domain).
 */
export const PERSONAL_PORTFOLIO_ENABLED = process.env.PERSONAL_PORTFOLIO === 'true'

const PERSONAL_PREFIXES = ['/about', '/blog'] as const

/** Returns true if a locale-stripped pathname belongs to the personal portfolio. */
export function isPersonalRoute(barePath: string): boolean {
  return PERSONAL_PREFIXES.some((prefix) => barePath === prefix || barePath.startsWith(`${prefix}/`))
}
