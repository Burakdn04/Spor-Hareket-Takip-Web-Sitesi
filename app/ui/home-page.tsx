import type { Handle } from 'remix/ui'
import { css } from 'remix/ui'

import { Document } from './document.tsx'

export function HomePage() {
  return () => {
    return (
      <Document title="Hareket Takip">
        <main
          mix={css({
            minHeight: '100vh',
            margin: 0,
            padding: '24px',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            background: 'radial-gradient(circle at top left, rgba(99,102,241,0.28), transparent 15%), radial-gradient(circle at 35% 25%, rgba(236,72,153,0.22), transparent 16%), radial-gradient(circle at center, rgba(59,130,246,0.14), transparent 14%), radial-gradient(circle at bottom right, rgba(34,211,238,0.22), transparent 18%), linear-gradient(180deg, #edf2ff 0%, #e0f2fe 40%, #f8fafc 100%)',
            fontFamily: 'Inter, system-ui, sans-serif',
            color: '#111827',
          })}
        >
          <div
            mix={css({
              width: '100%',
              maxWidth: '960px',
              display: 'grid',
              gap: '32px',
            })}
          >
            <section
              mix={css({
                position: 'relative',
                display: 'grid',
                gap: '16px',
                padding: '32px',
                marginTop: '-12px',
                borderRadius: '32px',
                background: 'linear-gradient(135deg, rgba(112, 114, 119, 0.86), rgba(51, 64, 83, 0.95) 45%, rgba(51, 65, 85, 0.88))',
                boxShadow: '0 30px 90px rgb(15, 23, 42)',
                border: '1px solid rgba(148, 163, 184, 0.12)',
                backdropFilter: 'blur(18px)',
                overflow: 'hidden',
              })}
            >
              <div mix={css({ display: 'grid', gap: '16px', position: 'relative' })}>
                <div
                  mix={css({
                    position: 'absolute',
                    inset: 0,
                    background: 'radial-gradient(circle at 15% 20%, rgba(59,130,246,0.24), transparent 18%), radial-gradient(circle at 80% 15%, rgba(236,72,153,0.18), transparent 20%), linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.0))',
                    pointerEvents: 'none',
                  })}
                />
                <p
                  mix={css({
                    margin: 0,
                    color: '#8b5cf6',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.2em',
                    fontSize: '12px',
                    position: 'relative',
                    zIndex: 1,
                  })}
                >
                  Life For Spor
                </p>
                <h1
                  mix={css({
                    margin: 0,
                    fontSize: '3rem',
                    lineHeight: 1.05,
                    color: '#f8fafc',
                    position: 'relative',
                    zIndex: 1,
                  })}
                >
                  Spor hareketleri ve haftalık takviminizi tek yerden yönetin
                </h1>
                <p
                  mix={css({
                    margin: 0,
                    color: '#cbd5e1',
                    fontSize: '1.05rem',
                    lineHeight: 1.8,
                    maxWidth: '720px',
                    position: 'relative',
                    zIndex: 1,
                  })}
                >
                  Spor hareketlerini kaydedin, set ve tekrar sayılarını takip edin, ağırlık birimlerini dönüştürün ve haftalık takviminizi kolayca yönetin.
                </p>
              </div>

              <div
                mix={css({
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '18px',
                })}
              >
                <Card href="/exercise" title="Hareket Ekleme" description="Set aralıklarını oluşturun, ağırlık girin ve kg/lbs dönüşümü yapın." />
                <Card href="/calendar" title="Takvim" description="Haftalık spor günlerinizi saat sütunlarıyla takip edin." />
              </div>
            </section>

            <section
              mix={css({
                position: 'relative',
                display: 'grid',
                gap: '16px',
                padding: '32px',
                borderRadius: '32px',
                background: 'linear-gradient(135deg, rgba(124, 125, 128, 0.76), rgba(30, 41, 59, 0.95) 45%, rgba(51, 65, 85, 0.88))',
                boxShadow: '0 30px 90px rgba(15, 23, 42, 0.82)',
                border: '1px solid rgba(148, 163, 184, 0.12)',
                backdropFilter: 'blur(18px)',
                overflow: 'hidden',
              })}
            >
              <div
                mix={css({
                  position: 'absolute',
                  inset: 0,
                  background: 'radial-gradient(circle at 15% 20%, rgba(59,130,246,0.24), transparent 18%), radial-gradient(circle at 80% 15%, rgba(236,72,153,0.18), transparent 20%), linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.0))',
                  pointerEvents: 'none',
                })}
              />
              <div mix={css({ display: 'grid', gap: '16px', position: 'relative' })}>
                <p
                  mix={css({
                    margin: 0,
                    color: '#8b5cf6',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.2em',
                    fontSize: '12px',
                    position: 'relative',
                    zIndex: 1,
                  })}
                >
                  Küçük Bir Hatırlatma
                </p>
                <h2
                  mix={css({
                    margin: 0,
                    fontSize: '2rem',
                    lineHeight: 1.1,
                    color: '#f8fafc',
                    position: 'relative',
                    zIndex: 1,
                  })}
                >
                  insanlarla yollarınızın sonsuza kadar ayrılmasının ne kadar kolay olduğunu keşfedince şok olacaksınız. 
                  Bu yüzden etrafınızda tutmak istediğiniz birini bulduğunuzda bu konuda bir şey yapın.
                </h2>
                <p
                  mix={css({
                    margin: 0,
                    color: '#cbd5e1',
                    fontSize: '1.05rem',
                    lineHeight: 1.75,
                    maxWidth: '720px',
                    position: 'relative',
                    zIndex: 1,
                  })}
                >
                </p>
              </div>
            </section>
          </div>
        </main>
      </Document>
    )
  }
}

function Card(handle: Handle<{ href: string; title: string; description: string }>) {
  return () => {
    let { href, title, description } = handle.props

    return (
      <a href={href} mix={css(cardStyle)}>
        <div mix={css({ display: 'grid', gap: '12px' })}>
          <p mix={css({ margin: 0, color: '#4f46e5', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '12px' })}>
            {title}
          </p>
          <p mix={css({ margin: 0, color: '#374151', fontSize: '1rem', lineHeight: 1.7 })}>
            {description}
          </p>
        </div>
        <span mix={css({ color: '#4338ca', fontWeight: 700, fontSize: '14px' })}>Git</span>
      </a>
    )
  }
}

const cardStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '16px',
  padding: '24px',
  borderRadius: '24px',
  background: 'linear-gradient(135deg, rgba(211, 220, 243, 0.86), rgba(219, 201, 247, 0.95) 45%, rgba(167, 204, 209, 0.88))',
  color: '#111827',
  textDecoration: 'none',
  transition: 'transform 150ms ease, box-shadow 150ms ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 18px 36px rgba(15, 23, 42, 0.08)',
  },
}
