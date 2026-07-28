import type { Handle } from 'remix/ui'
import { css } from 'remix/ui'

import { Document } from './document.tsx'

const days = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar']
const hours = ['10:00 - 11:00', '12:00 - 13:00', '14:00 - 15:00', '16:00 - 17:00', '18:00 - 19:00', '20:00 - 21:00']

export function CalendarPage() {
  return () => (
    <Document title="Spor Takvimi">
      <main
        mix={css({
          minHeight: '100vh',
          padding: '32px 24px',
          background: 'radial-gradient(circle at top left, rgba(99,102,241,0.28), transparent 15%), radial-gradient(circle at 35% 25%, rgba(236,72,153,0.22), transparent 16%), radial-gradient(circle at center, rgba(59,130,246,0.14), transparent 14%), radial-gradient(circle at bottom right, rgba(34,211,238,0.22), transparent 18%), linear-gradient(180deg, #edf2ff 0%, #e0f2fe 40%, #f8fafc 100%)',
          color: '#111827',
          fontFamily: 'Inter, system-ui, sans-serif',
          backdropFilter: 'blur(6px)',
        })}
      >
        <div
          mix={css({
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gap: '28px',
          })}
        >
          <header
            mix={css({
              display: 'grid',
              gap: '22px',
            })}
          >
            <div
              mix={css({
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '28px',
                minHeight: '180px',
                display: 'flex',
                alignItems: 'center',
                padding: '22px',
                background: 'linear-gradient(135deg, rgba(99,102,241,0.18), rgba(56,189,248,0.14))',
                boxShadow: '0 20px 60px rgba(15, 23, 42, 0.08)',
              })}
            >
              <div
                mix={css({
                  position: 'absolute',
                  inset: 0,
                  background: 'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.65), transparent 22%), radial-gradient(circle at 80% 25%, rgba(236,72,153,0.16), transparent 20%), radial-gradient(circle at 60% 80%, rgba(34,211,238,0.14), transparent 18%)',
                  pointerEvents: 'none',
                })}
              />
              <div mix={css({ position: 'relative', zIndex: 1, maxWidth: '720px' })}>
                <p mix={css({ margin: 0, color: '#6366f1', fontWeight: 700, fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase' })}>
                  Spor Takvimi
                </p>
                <h1 mix={css({ margin: '16px 0 0', fontSize: '2.5rem', lineHeight: 1.05, color: '#111827' })}>
                  Her Yeni Gün Eskisinden Daha İyisin
                </h1>
                <p mix={css({ margin: '18px 0 0', maxWidth: '680px', color: '#475569', fontSize: '1rem', lineHeight: 1.8 })}>
                  Hafta boyunca randevularını kolayca planla, boş hücrelere tıklayarak hızlıca not ekle ve antrenman akışını net şekilde takip et.
                </p>
              </div>
            </div>
            <nav mix={css({ display: 'flex', gap: '12px', flexWrap: 'wrap' })}>
              <a href="/" mix={css(navLinkStyle)}>
                Ana Sayfa
              </a>
              <a href="/exercise" mix={css(navLinkStyle)}>
                Hareket Ekleme
              </a>
            </nav>
          </header>

          <section
            mix={css({
              overflowX: 'auto',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.96), rgba(239,246,255,0.90))',
              borderRadius: '24px',
              padding: '24px',
              boxShadow: '0 14px 40px rgba(15, 23, 42, 0.07)',
              border: '1px solid rgba(59,130,246,0.15)',
            })}
          >
            <div mix={css({ display: 'grid', gridTemplateColumns: '140px repeat(7, minmax(120px, 1fr))', gap: '12px', minWidth: '1080px', background: 'linear-gradient(180deg, rgba(236,238,255,0.75), rgba(255,255,255,0.95))', padding: '16px', borderRadius: '24px', border: '1px solid rgba(59,130,246,0.12)' })}>
              <div mix={css(headerCellStyle)}>Saat</div>
              {days.map((day) => (
                <div key={day} mix={css(headerCellStyle)}>
                  {day}
                </div>
              ))}
              {hours.map((hour) => {
                return [
                  <div key={`${hour}-label`} mix={css(timeCellStyle)}>
                    {hour}
                  </div>,
                  ...days.map((day) => (
                    <div key={`${day}-${hour}`} mix={css(dayCellStyle)}>
                      <div mix={css(cellContentStyle)} contentEditable={true} />
                    </div>
                  )),
                ]
              })}
            </div>
          </section>
        </div>
      </main>
    </Document>
  )
}

const navLinkStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '10px 18px',
  borderRadius: '999px',
  background: '#eef2ff',
  color: '#4338ca',
  textDecoration: 'none',
  fontWeight: 700,
  transition: 'background 150ms ease',
  '&:hover': { background: '#e0e7ff' },
}

const headerCellStyle = {
  textAlign: 'center',
  padding: '10px 12px',
  borderBottom: '1px solid rgba(148,163,184,0.24)',
  color: '#374151',
  fontWeight: 700,
  fontSize: '13px',
  background: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(34,211,238,0.12))',
  borderRadius: '14px',
  border: '1px solid rgba(124,58,237,0.18)',
  minHeight: '52px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
}

const timeCellStyle = {
  padding: '10px 12px',
  borderBottom: '1px solid rgba(148,163,184,0.16)',
  fontWeight: 700,
  color: '#111827',
  background: 'linear-gradient(135deg, rgba(124,58,237,0.10), rgba(34,211,238,0.10))',
  width: '120px',
  borderRadius: '18px',
  border: '1px solid rgba(124,58,237,0.18)',
}

const dayCellStyle = {
  padding: '10px 12px',
  borderBottom: '1px solid rgba(148,163,184,0.16)',
  borderRight: '1px solid rgba(148,163,184,0.16)',
  verticalAlign: 'top',
}

const cellContentStyle = {
  minHeight: '40px',
  height: '40px',
  display: 'grid',
  alignContent: 'center',
  gap: '6px',
  padding: '8px',
  borderRadius: '18px',
  background: 'linear-gradient(180deg, rgba(255,255,255,0.95), rgba(248,250,252,0.95)) padding-box, linear-gradient(135deg, rgba(124,58,237,0.25), rgba(34,211,238,0.23)) border-box',
  border: '1px solid transparent',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.85)',
}

