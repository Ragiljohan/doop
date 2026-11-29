import config from '../brand/brand.config.json' with { type: 'json' }

export type BrandLinks = {
  source: string
  upstream: string
  docs: string
  download: string
  website: string
}

export type BrandConfig = {
  name: string
  shortName: string
  tagline: string
  description: string
  primaryColor: string
  accentColor: string
  supportEmail: string
  senderName: string
  emailFrom: string
  publicUrl: string
  footer: string
  /** Whether the app shows a "Source" link to `links.source`. Absent counts
   *  as on. The AGPL (section 13) asks a modified version run over a network
   *  to offer its users the source; turning this off moves that duty
   *  elsewhere (see NOTICE). */
  showSourceLink?: boolean
  /** Whether Home may ask a returning person to star `links.source` on
   *  GitHub (src/components/StarCard.tsx). Absent counts as on. */
  showGithubStar?: boolean
  /** Whether pages suggest the upstream Doop desktop and iOS apps: the rail's
   *  desktop card, the iPhone sheet and Safari's Smart App Banner on canvas
   *  links (src/lib/nativeApp.ts). Absent counts as on. */
  showNativeApps?: boolean
  links: BrandLinks
}

const file = config as BrandConfig

function slug(value: string): string {
  const out = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return out || 'design'
}

function hostOf(url: string): string {
  if (!url) return ''
  try {
    return new URL(url).host
  } catch {
    return ''
  }
}

const mcpSlug = slug(file.shortName)

/** The white-label identity. Edit `brand/brand.config.json`, then `bun run apply-brand`. */
export const brand = {
  ...file,
  emailFrom: file.emailFrom || `${file.senderName} <no-reply@localhost>`,
  publicHost: hostOf(file.publicUrl),
  showSourceLink: file.showSourceLink !== false && !!file.links.source,
  showNativeApps: file.showNativeApps !== false,
  showGithubStar: file.showGithubStar !== false && file.links.source.startsWith('https://github.com/'),
  mcpSlug,
  mcpName: `${mcpSlug}-canvas`,
}

/** Token left in translation catalogs. `translateIn` swaps it for `brand.name`. */
export const BRAND_TOKEN = '%%APP%%'

/** Replace catalog tokens. Strings that never carried the product name pass through. */
export function applyBrand(text: string): string {
  if (!text.includes('%%APP')) return text
  return text
    .replaceAll('%%APP%%', brand.name)
    .replaceAll('%%APP_URL%%', brand.publicUrl)
    .replaceAll('%%APP_HOST%%', brand.publicHost)
}
