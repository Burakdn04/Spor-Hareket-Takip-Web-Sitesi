import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

import { Document } from './document.tsx'

export function ExercisePage() {
  return () => (
    <Document title="Hareket Ekleme">
      <main
        mix={css({
          margin: 0,
          minHeight: '100vh',
          padding: '32px 24px',
          color: '#111827',
          background: 'radial-gradient(circle at top left, rgba(99,102,241,0.28), transparent 15%), radial-gradient(circle at 35% 25%, rgba(236,72,153,0.22), transparent 16%), radial-gradient(circle at center, rgba(59,130,246,0.14), transparent 14%), radial-gradient(circle at bottom right, rgba(34,211,238,0.22), transparent 18%), linear-gradient(180deg, #edf2ff 0%, #e0f2fe 40%, #f8fafc 100%)',
          fontFamily: 'Inter, system-ui, sans-serif',
        })}
      >
        <div
          mix={css({
            width: '100%',
            maxWidth: '1120px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
          })}
        >
          <section
            mix={css({
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.98), rgba(30, 41, 59, 0.95) 45%, rgba(51, 65, 85, 0.88))',
              borderRadius: '28px',
              padding: '32px',
              boxShadow: '0 30px 90px rgba(15, 23, 42, 0.24)',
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
            <div
              mix={css({
                position: 'relative',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '20px',
                flexWrap: 'wrap',
              })}
            >
              <div>
                <p
                  mix={css({
                    margin: 0,
                    color: '#7c3aed',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.28em',
                    fontSize: '12px',
                  })}
                >
                  Spor Hareketleri
                </p>
                <h1
                  mix={css({
                    margin: '12px 0 0',
                    fontSize: '2.75rem',
                    lineHeight: 1.05,
                    color: '#f8fafc',
                  })}
                >
                  One Day Or Day One
                </h1>
              </div>
              <nav
                mix={css({
                  display: 'flex',
                  gap: '12px',
                  flexWrap: 'wrap',
                })}
              >
                <a
                  href="/"
                  mix={css(navLinkStyle)}
                >
                  Ana Sayfa
                </a>
                <a
                  href="/calendar"
                  mix={css(navLinkStyle)}
                >
                  Takvim
                </a>
              </nav>
            </div>

            <p
              mix={css({
                margin: 0,
                maxWidth: '720px',
                color: '#cbd5e1',
                lineHeight: 1.75,
                fontSize: '15px',
              })}
            >
              Bu sayfada spor hareketlerinizi yönetebilir, her hareketin altındaki set bilgilerini görebilir ve ağırlık birimini kolayca değiştirebilirsiniz.
            </p>
          </section>

          <section
            mix={css({
              display: 'grid',
              gap: '24px',
            })}
          >
            <div
              mix={css({
                display: 'grid',
                gap: '24px',
                background: '#fff',
                borderRadius: '20px',
                padding: '24px',
                boxShadow: '0 12px 32px rgba(15, 23, 42, 0.06)',
              })}
            >
              <div
                mix={css({
                  display: 'grid',
                  gap: '12px',
                })}
              >
                <label
                  mix={css({
                    fontWeight: 700,
                    color: '#111827',
                    fontSize: '14px',
                  })}
                  htmlFor="exercise-name"
                >
                  Hareket Adı
                </label>
                <input
                  id="exercise-name"
                  type="text"
                  placeholder="Örneğin: Squat, Bench Press"
                  mix={css(inputStyle)}
                />
              </div>

              <div
                mix={css({
                  display: 'grid',
                  gap: '16px',
                  gridTemplateColumns: 'repeat(5, minmax(180px, 1fr))',
                })}
              >
                <label mix={css(fieldLabelStyle)} htmlFor="exercise-type">
                  Hareket Çeşidi
                </label>
                <label mix={css(fieldLabelStyle)} htmlFor="set-count">
                  Set Sayısı
                </label>
                <label mix={css(fieldLabelStyle)} htmlFor="reps">
                  Tekrar
                </label>
                <label mix={css(fieldLabelStyle)} htmlFor="weight-input">
                  Ağırlık
                </label>
                <label mix={css(fieldLabelStyle)} htmlFor="weight-unit-from">
                  Birim
                </label>
                <input id="exercise-type" type="text" placeholder="Örneğin: Bacak, Göğüs" mix={css(inputStyle)} />
                <input id="set-count" type="number" min="1" defaultValue="3" mix={css(inputStyle)} />
                <input id="reps" type="number" min="1" defaultValue="12" mix={css(inputStyle)} />
                <input id="weight-input" type="number" min="0" step="0.5" defaultValue="20" mix={css(inputStyle)} />
                <select id="weight-unit-from" mix={css(selectStyle)}>
                  <option value="kg">kg</option>
                  <option value="lbs">lbs</option>
                </select>
              </div>

              <div
                mix={css({
                  display: 'grid',
                  gap: '12px',
                })}
              >
                <label mix={css(fieldLabelStyle)} htmlFor="note">
                  Not
                </label>
                <textarea id="note" rows={3} placeholder="Küçük bir not ekleyin" mix={css(textareaStyle)} />
              </div>

              <div
                mix={css({
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  alignItems: 'center',
                })}
              >
                <button id="add-set-button" mix={css(buttonStyle)}>
                  Yeni Hareket Ekle
                </button>
                <span
                  mix={css({
                    color: '#4b5563',
                    fontSize: '14px',
                  })}
                >
                  Her eklenen hareket bir kart olarak listelenecek.
                </span>
              </div>

              <div id="sets-list" mix={css({ display: 'flex', flexWrap: 'wrap', gap: '18px' })}>
                <div
                  id="empty-sets"
                  mix={css({
                    padding: '20px',
                    borderRadius: '20px',
                    border: '1px dashed #d1d5db',
                    background: '#f9fafb',
                    color: '#6b7280',
                    textAlign: 'center',
                    minWidth: '280px',
                    flex: '1 1 300px',
                  })}
                >
                  Henüz hareket eklenmedi. "Yeni Hareket Ekle" butonuna baslayin.
                </div>
              </div>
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

const inputStyle = {
  width: ' 90px',
  minWidth: '150px',
  padding: '12px 14px',
  borderRadius: '18px',
  border: '1px solid #d1d5db',
  background: '#fff',
  color: '#111827',
}

const selectStyle = {
  minWidth: '120px',
  padding: '12px 14px',
  borderRadius: '18px',
  border: '1px solid #d1d5db',
  background: '#fff',
  color: '#111827',
}

const buttonStyle = {
  padding: '12px 18px',
  borderRadius: '18px',
  border: 'none',
  color: '#fff',
  background: '#4338ca',
  fontWeight: 700,
  cursor: 'pointer',
}

const removeButtonStyle = {
  padding: '10px 14px',
  borderRadius: '18px',
  border: '1px solid #d1d5db',
  color: '#ef4444',
  background: '#fff',
  cursor: 'pointer',
}

const convertButtonStyle = {
  padding: '10px 14px',
  borderRadius: '18px   ',
  border: '1px solid #4338ca',
  background: '#eef2ff',
  color: '#4338ca',
  fontWeight: 700,
  cursor: 'pointer',
}

const fieldLabelStyle = {
  display: 'block',
  color: '#374151',
  fontWeight: 700,
  fontSize: '14px',
  marginBottom: '8px',
}

const setCardStyle = {
  minWidth: '280px',
  flex: '1 1 320px',
  padding: '24px',
  borderRadius: '26px',
  background: 'rgba(255,255,255,0.94)',
  border: '1px solid rgba(229,231,235,0.9)',
  display: 'grid',
  gap: '18px',
  boxShadow: '0 24px 60px rgba(124,58,237,0.18)',
  position: 'relative',
  overflow: 'hidden',
}

const cardHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '16px',
  alignItems: 'center',
}

const cardNameStyle = {
  margin: 0,
  fontSize: '1.1rem',
  fontWeight: 700,
  color: '#111827',
}

const cardMetaStyle = {
  margin: '8px 0 0',
  color: '#4b5563',
  fontSize: '0.95rem',
}

const cardWeightStyle = {
  padding: '18px',
  borderRadius: '20px',
  background: '#fff',
  color: '#111827',
  fontSize: '1.05rem',
  fontWeight: 700,
  border: '1px solid #e5e7eb',
}

const cardFooterStyle = {
  display: 'flex',
  justifyContent: 'flex-end',
}

const tableInputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: '12px',
  border: '1px solid #d1d5db',
  background: '#f8fafc',
  color: '#111827',
}

const textareaStyle = {
  width: '100%',
  minWidth: '140px',
  padding: '12px 14px',
  borderRadius: '14px',
  border: '1px solid #d1d5db',
  background: '#fff',
  color: '#111827',
  resize: 'vertical',
}

const cardNoteStyle = {
  padding: '16px',
  borderRadius: '18px',
  background: '#fff',
  border: '1px solid #e5e7eb',
  color: '#4b5563',
  fontSize: '0.95rem',
  lineHeight: 1.6,
}
