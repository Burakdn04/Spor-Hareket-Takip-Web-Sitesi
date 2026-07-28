function toNumber(value) {
  let parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

function formatWeight(value, unit) {
  return `${value.toFixed(2)} ${unit}`
}

function getConvertedWeight(value, fromUnit, toUnit) {
  if (fromUnit === toUnit) return value
  if (fromUnit === 'kg' && toUnit === 'lbs') return value * 2.20462
  if (fromUnit === 'lbs' && toUnit === 'kg') return value / 2.20462
  return value
}

export function initializeExerciseInteractions() {
  let addButton = document.getElementById('add-set-button')
  let setsList = document.getElementById('sets-list')
  let exerciseName = document.getElementById('exercise-name')
  let setCountInput = document.getElementById('set-count')
  let repsInput = document.getElementById('reps')
  let weightInput = document.getElementById('weight-input')
  let unitFrom = document.getElementById('weight-unit-from')

  if (!addButton || !setsList || !exerciseName || !setCountInput || !repsInput || !weightInput || !unitFrom) {
    return
  }

  function formatCardHtml(name, type, note, sets, reps, weight, unit) {
    return `
      <div class="set-card" style="padding: 1px; border-radius: 28px; background: linear-gradient(135deg, rgba(124,58,237,1), rgba(34,211,238,1)); box-shadow: 0 30px 90px rgba(124,58,237,0.20), 0 0 40px rgba(34,211,238,0.18);">
        <div style="position: relative; padding: 22px; border-radius: 26px; background: rgba(255,255,255,0.95); backdrop-filter: blur(12px); display: grid; gap: 18px; overflow: hidden;">
          <div style="position: absolute; inset: 0; background: radial-gradient(circle at top left, rgba(124,58,237,0.18), transparent 30%), radial-gradient(circle at bottom right, rgba(34,211,238,0.18), transparent 30%); pointer-events: none;"></div>
          <div style="position: relative; display: flex; flex-direction: column; gap: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
              <div>
                <p style="margin:0; font-size:1.15rem; font-weight:700; color:#000000;">Hareket: <span data-field="name">${name || 'Yeni Hareket'}</span></p>
                <p style="margin:6px 0 0; color:#6b7280; font-size:0.95rem;">Tür: <span data-field="type">${type ? type : 'Genel Hareket'}</span></p>
              </div>
              <button type="button" class="convert-weight-button" style="padding: 10px 14px; border-radius: 14px; border: none; background: #4338ca; color: #ffffff; font-weight: 700; cursor: pointer; box-shadow: 0 10px 25px rgba(67,56,202,0.25);">Dönüştür</button>
            </div>
            <div style="display: flex; gap: 10px; flex-wrap: wrap; align-items: center;">
              <span style="padding: 10px 14px; border-radius: 999px; background: #eef2ff; color: #111827; font-weight: 700; font-size: 0.95rem;">Set: <span data-field="sets">${sets}</span> x <span data-field="reps">${reps}</span></span>
            </div>
          </div>
          <div data-weight-block style="position: relative; padding: 18px; border-radius: 20px; background: #fff; color: #111827; font-size: 1.05rem; font-weight: 700; border: 1px solid #e5e7eb;">Ağırlık: <span data-field="weight">${weight}</span> <span data-field="unit">${unit}</span></div>
          ${note ? `<div style="padding: 16px; border-radius: 18px; background: #fff; border: 1px solid #e5e7eb; color: #111827; font-size: 0.95rem; line-height: 1.6;"><strong>Not:</strong> <span data-field="note">${note}</span></div>` : ''}
          <div style="position: relative; display: flex; gap: 10px; flex-wrap: wrap; justify-content: flex-end;">
            <button type="button" data-action="edit-set" style="padding: 10px 14px; border-radius: 14px; border: 1px solid #4338ca; background: #eff6ff; color: #4338ca; cursor: pointer;">Düzenle</button>
            <button type="button" data-action="remove-set" style="padding: 10px 14px; border-radius: 14px; border: 1px solid #d1d5db; background: #c76868; color: #000000; cursor: pointer;">Sil</button>
          </div>
        </div>
      </div>
    `
  }

  function getConvertedWeightValue(value, fromUnit) {
    if (fromUnit === 'kg') {
      return (value * 2.20462).toFixed(1)
    }
    return (value / 2.20462).toFixed(1)
  }

  let exerciseType = document.getElementById('exercise-type')
  let noteInput = document.getElementById('note')

  if (!exerciseType || !noteInput) {
    return
  }

  addButton.addEventListener('click', (event) => {
    event.preventDefault()

    let name = exerciseName.value.trim() || 'Yeni Hareket'
    let type = exerciseType.value.trim()
    let note = noteInput.value.trim()
    let sets = Number(setCountInput.value) || 1
    let reps = Number(repsInput.value) || 10
    let weight = Number(weightInput.value) || 0
    let unit = unitFrom.value || 'kg'

    let placeholder = document.getElementById('empty-sets')
    if (placeholder) placeholder.remove()

    let card = document.createElement('div')
    card.innerHTML = formatCardHtml(name, type, note, sets, reps, weight, unit)
    setsList.appendChild(card)
  })

  setsList.addEventListener('click', (event) => {
    let target = event.target
    if (!(target instanceof HTMLElement)) return

    if (target.dataset.action === 'remove-set') {
      let card = target.closest('.set-card')
      if (card) {
        card.remove()
        if (!setsList.querySelector('.set-card')) {
          let placeholder = document.createElement('div')
          placeholder.id = 'empty-sets'
          placeholder.style.padding = '20px'
          placeholder.style.borderRadius = '20px'
          placeholder.style.border = '1px dashed #d1d5db'
          placeholder.style.background = '#f9fafb'
          placeholder.style.color = '#6b7280'
          placeholder.style.textAlign = 'center'
          placeholder.textContent = 'Henüz set eklenmedi. "Yeni Set Ekle" butonuna baslayin.'
          setsList.appendChild(placeholder)
        }
      }
      return
    }

    if (target.classList.contains('convert-weight-button')) {
      let card = target.closest('.set-card')
      if (!card) return
      let weightText = card.querySelector('[data-weight-block]')
      if (!weightText) return

      let match = weightText.textContent.trim().match(/Ağırlık:\s*([0-9]+(?:\.[0-9]+)?)\s*(kg|lbs)/i)
      if (!match) return

      let value = Number(match[1])
      let unit = match[2].toLowerCase()
      if (!Number.isFinite(value)) return

      let converted = getConvertedWeightValue(value, unit)
      let nextUnit = unit === 'kg' ? 'lbs' : 'kg'
      let weightSpan = card.querySelector('[data-field="weight"]')
      let unitSpan = card.querySelector('[data-field="unit"]')
      if (weightSpan && unitSpan) {
        weightSpan.textContent = converted
        unitSpan.textContent = nextUnit
      } else {
        weightText.textContent = `Ağırlık: ${converted} ${nextUnit}`
      }
      return
    }

    if (target.dataset.action === 'edit-set') {
      let card = target.closest('.set-card')
      if (!card) return

      let isEditing = target.dataset.mode === 'edit'
      if (!isEditing) {
        target.textContent = 'Kaydet'
        target.dataset.mode = 'edit'

        let fields = [
          {name: 'name', type: 'text'},
          {name: 'type', type: 'text'},
          {name: 'sets', type: 'number'},
          {name: 'reps', type: 'number'},
          {name: 'weight', type: 'number'},
          {name: 'unit', type: 'text'},
          {name: 'note', type: 'text'},
        ]

        fields.forEach((field) => {
          let span = card.querySelector(`[data-field="${field.name}"]`)
          if (!span) return

          let input = document.createElement('input')
          input.type = field.type
          input.value = span.textContent.trim()
          input.dataset.field = field.name
          input.style.fontSize = '0.95rem'
          input.style.padding = '10px'
          input.style.borderRadius = '12px'
          input.style.border = '1px solid #cbd5e1'
          input.style.width = field.type === 'text' ? '100%' : '80px'
          input.style.boxSizing = 'border-box'
          input.style.marginTop = field.name === 'type' ? '6px' : ''

          span.replaceWith(input)
        })
      } else {
        target.textContent = 'Düzenle'
        target.dataset.mode = ''

        let fields = ['name', 'type', 'sets', 'reps', 'weight', 'unit', 'note']
        fields.forEach((field) => {
          let input = card.querySelector(`input[data-field="${field}"]`)
          if (!input) return
          let value = input.value.trim()
          if (!value) {
            if (field === 'name') value = 'Yeni Hareket'
            if (field === 'type') value = 'Genel Hareket'
            if (field === 'sets' || field === 'reps' || field === 'weight') value = '0'
            if (field === 'unit') value = 'kg'
          }
          let span = document.createElement('span')
          span.dataset.field = field
          span.textContent = value
          if (field === 'sets' || field === 'reps' || field === 'weight' || field === 'unit') {
            span.style.fontWeight = '700'
          }
          input.replaceWith(span)
        })
      }
    }
  })
}
