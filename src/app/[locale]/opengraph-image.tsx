import { ImageResponse } from 'next/og'
import { isLocale, locales } from '@/i18n/config'
import { site } from '@/content/site'

export const alt = `${site.brand} · ${site.name}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Needed because this file lives under [locale]: one image per language.
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

/**
 * Social share card: cmonworks lab brand + author + role on the same neutral/indigo look as the site.
 * next/og only supports a CSS subset (flexbox, inline styles), hence the
 * inline styles; the thin gradient line mirrors `.accent-line`.
 */
export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const l = isLocale(locale) ? locale : 'es'
  const lab = site.labLabel[l]
  const role = site.role[l]
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 96px',
          background: '#fafaf9',
          color: '#1c1917',
        }}
      >
        <div style={{ width: 96, height: 6, borderRadius: 3, background: 'linear-gradient(90deg, #4f46e5, #7c3aed, #059669)' }} />
        <div style={{ marginTop: 32, fontSize: 30, fontWeight: 600, color: '#4f46e5', letterSpacing: 1 }}>
          {`${site.domain} · ${lab}`}
        </div>
        <div style={{ marginTop: 16, fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>{site.brand}</div>
        <div style={{ marginTop: 16, fontSize: 40, color: '#57534e' }}>{`${site.name} · ${role}`}</div>
      </div>
    ),
    size,
  )
}
