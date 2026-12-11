import { ImageResponse } from 'next/og'

export const alt = 'AIVO by VIBATO: IA y automatización a medida para fabricantes'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Editorial card for link previews: paper, ink, orange accent, no rounded corners
export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const es = locale !== 'en'
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#EEECE6',
          color: '#0D0D0C',
          padding: '72px 80px'
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 4 }}>AIVO BY VIBATO · VALENCIA</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 84, lineHeight: 1, fontWeight: 600 }}>
          <span>{es ? 'IA a medida' : 'Made-to-measure AI'}</span>
          <span style={{ color: '#FF4D1A' }}>{es ? 'para fabricantes.' : 'for manufacturers.'}</span>
        </div>
        <div style={{ display: 'flex', fontSize: 30, borderTop: '2px solid #0D0D0C', paddingTop: 28 }}>
          {es ? 'OMIO Atelier: −45 % de tiempo en presupuestos y ofertas' : 'OMIO Atelier: −45% time on quotes and offers'}
        </div>
      </div>
    ),
    size
  )
}
