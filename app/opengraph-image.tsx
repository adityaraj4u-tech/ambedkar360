import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Ambedkar360 \u2014 A Living Digital Archive'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 80,
          backgroundColor: '#0f172a',
          color: '#f8fafc',
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: '#c56a35', textTransform: 'uppercase' }}>
          A living archive
        </div>
        <div style={{ marginTop: 24, fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>
          Ambedkar360
        </div>
        <div style={{ marginTop: 28, maxWidth: 720, fontSize: 28, color: '#94a3b8', lineHeight: 1.35 }}>
          Writings, speeches, and the constitutional imagination of Dr. B. R. Ambedkar.
        </div>
      </div>
    ),
    { ...size },
  )
}
