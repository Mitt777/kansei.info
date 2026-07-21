import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'HCII 2026 Save Plan Impulse research by Mitsuhiko Fujii'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', padding: 72, background: '#fafaf8', color: '#1a1a2e', fontFamily: 'sans-serif', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: '0 0 auto', height: 10, background: '#10b981' }} />
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, letterSpacing: 4, color: '#10b981' }}>
          <span>HCII 2026 / SPRINGER LNCS</span><span>kansei.info</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 64, lineHeight: 1.22, fontWeight: 500 }}>Save → Plan → Impulse</div>
          <div style={{ display: 'flex', marginTop: 22, fontSize: 30, color: '#5a5a72' }}>那須のSNS観光研究 — 60日間・468本の動画観測</div>
        </div>
        <div style={{ display: 'flex', gap: 40, fontSize: 24, color: '#5a5a72' }}>
          <span>Instagram / SAVE</span><span>YouTube / PLAN</span><span>TikTok / IMPULSE</span>
        </div>
      </div>
    </div>,
    size,
  )
}
