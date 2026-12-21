import { useEffect, useRef, useState } from 'react'
import './App.css'
import { useI18n } from './i18n.js'

function createEmptyItem() {
  return { id: crypto.randomUUID(), value: '' }
}

function shuffle(values) {
  const next = [...values]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

function buildSheet(values) {
  return shuffle(values).map((value, index) => ({
    id: `${Date.now()}-${index}-${Math.random().toString(36).slice(2, 8)}`,
    value,
    revealed: false,
  }))
}

const SCRATCH_PATTERNS = [
  'radial-gradient(circle at 18% 28%, rgba(255,255,255,0.16) 0 12%, transparent 13%), radial-gradient(circle at 76% 72%, rgba(0,0,0,0.12) 0 10%, transparent 11%), linear-gradient(155deg, #b8aea4 0%, #8f857c 46%, #736a62 100%)',
  'radial-gradient(circle at 72% 22%, rgba(255,255,255,0.14) 0 10%, transparent 11%), radial-gradient(circle at 28% 78%, rgba(0,0,0,0.1) 0 14%, transparent 15%), linear-gradient(140deg, #a9a097 0%, #857c73 48%, #6a6159 100%)',
  'radial-gradient(circle at 24% 70%, rgba(255,255,255,0.14) 0 11%, transparent 12%), radial-gradient(circle at 82% 35%, rgba(0,0,0,0.1) 0 9%, transparent 10%), linear-gradient(165deg, #b2a89f 0%, #8a8178 44%, #6f6660 100%)',
]

function ScratchCard({ card, index, onReveal }) {
  const { t } = useI18n()
  const [phase, setPhase] = useState('idle')
  const [particles, setParticles] = useState([])
  const timersRef = useRef([])

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout)
    }
  }, [])

  function triggerReveal() {
    if (card.revealed || phase !== 'idle') return

    const nextParticles = Array.from({ length: 18 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.5
      const distance = 28 + Math.random() * 55
      const size = 5 + Math.random() * 8
      return {
        id: `${card.id}-p-${i}-${Math.random().toString(36).slice(2, 7)}`,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance - 12,
        rot: (Math.random() - 0.5) * 260,
        size,
        delay: Math.random() * 90,
        tone: i % 3,
      }
    })

    setParticles(nextParticles)
    setPhase('scratching')

    // Reveal the content partway through the peel so it feels like scratching.
    const revealTimer = setTimeout(() => {
      onReveal(card.id)
    }, 650)

    const cleanupTimer = setTimeout(() => {
      setParticles([])
      setPhase('gone')
    }, 1100)

    timersRef.current.push(revealTimer, cleanupTimer)
  }

  const coverStyle = {
    backgroundImage: SCRATCH_PATTERNS[index % SCRATCH_PATTERNS.length],
  }

  const isScratching = phase === 'scratching'
  const isRevealed = card.revealed

  return (
    <div className={['scratch-card', isScratching ? 'is-scratching' : ''].join(' ').trim()}>
      <div className="scratch-content" aria-hidden={!isRevealed}>
        <span className={['scratch-value', isScratching || isRevealed ? 'scratch-value-revealed' : ''].join(' ').trim()}>
          {card.value}
        </span>
      </div>

      <div className="scratch-dust" aria-hidden="true">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className={`scratch-particle tone-${particle.tone}`}
            style={{
              '--x': `${particle.x}px`,
              '--y': `${particle.y}px`,
              '--rot': `${particle.rot}deg`,
              '--size': `${particle.size}px`,
              '--delay': `${particle.delay}ms`,
            }}
          />
        ))}
      </div>

      <button
        type="button"
        className={[
          'scratch-cover',
          isRevealed && !isScratching ? 'scratch-cover-revealed' : '',
          isScratching ? 'scratch-cover-scratching' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        onClick={triggerReveal}
        disabled={isRevealed || isScratching}
        aria-label={
          isRevealed
            ? t('revealedItem', index + 1, card.value)
            : t('scratchItem', index + 1)
        }
        style={coverStyle}
      >
        <span className="scratch-cover-shimmer" aria-hidden="true" />
        <span className="scratch-cover-noise" aria-hidden="true" />
        <span className="scratch-cover-inner">
          <span className="scratch-cover-mark">?</span>
          <span className="scratch-cover-text">
            {isScratching ? t('scratching') : t('scratchHere')}
          </span>
        </span>
      </button>
    </div>
  )
}

export default function App() {
  const { t } = useI18n()
  const [items, setItems] = useState([createEmptyItem()])
  const [sheet, setSheet] = useState(null)

  function handleItemChange(id, value) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, value } : item)),
    )
  }

  function addItem() {
    setItems((current) => [...current, createEmptyItem()])
  }

  function removeItem(id) {
    setItems((current) => {
      if (current.length === 1) {
        return [createEmptyItem()]
      }
      return current.filter((item) => item.id !== id)
    })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const values = items.map((item) => item.value.trim()).filter(Boolean)
    if (values.length === 0) {
      return
    }
    setSheet(buildSheet(values))
  }

  function revealCard(id) {
    setSheet((current) => {
      if (!current) return current
      return current.map((card) => (card.id === id ? { ...card, revealed: true } : card))
    })
  }

  function revealAll() {
    setSheet((current) => (current ? current.map((card) => ({ ...card, revealed: true })) : current))
  }

  function resetSheet() {
    setSheet(null)
  }

  function reshuffle() {
    setSheet((current) => {
      if (!current) return current
      return buildSheet(current.map((card) => card.value))
    })
  }

  const hasItems = items.some((item) => item.value.trim().length > 0)

  if (sheet) {
    const revealedCount = sheet.filter((card) => card.revealed).length

    return (
      <main className="page">
        <div className="card card-wide">
          <div className="sheet-header">
            <div>
              <p className="eyebrow">{t('appName')}</p>
              <h1>{t('sheetTitle')}</h1>
              <p className="description">{t('sheetDescription')}</p>
            </div>
            <p className="progress" aria-live="polite">
              {t('revealedProgress', {
                revealed: revealedCount,
                total: sheet.length,
              })}
            </p>
          </div>

          <div className="scratch-grid" aria-label={t('sheetAriaLabel')}>
            {sheet.map((card, index) => (
              <ScratchCard
                key={card.id}
                card={card}
                index={index}
                onReveal={revealCard}
              />
            ))}
          </div>

          <div className="actions">
            <button type="button" className="button button-secondary" onClick={resetSheet}>
              {t('backToEdit')}
            </button>
            <div className="actions-right">
              <button type="button" className="button button-secondary" onClick={reshuffle}>
                {t('shuffle')}
              </button>
              <button type="button" className="button button-primary" onClick={revealAll}>
                {t('revealAll')}
              </button>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="page">
      <div className="card">
        <p className="eyebrow">{t('appName')}</p>
        <h1>{t('createTitle')}</h1>
        <p className="description">{t('createDescription')}</p>

        <form className="form" onSubmit={handleSubmit}>
          <div className="items">
            {items.map((item, index) => (
              <div className="item-row" key={item.id}>
                <label className="field" htmlFor={`item-${item.id}`}>
                  <span className="field-label">{t('itemLabel', index + 1)}</span>
                  <input
                    id={`item-${item.id}`}
                    className="input"
                    type="text"
                    value={item.value}
                    onChange={(event) =>
                      handleItemChange(item.id, event.target.value)
                    }
                    placeholder={t('itemPlaceholder')}
                    maxLength={120}
                  />
                </label>
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => removeItem(item.id)}
                  aria-label={t('removeItem', index + 1)}
                  title={t('removeItem', index + 1)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="actions">
            <button type="button" className="button button-secondary" onClick={addItem}>
              {t('addItem')}
            </button>
            <button type="submit" className="button button-primary" disabled={!hasItems}>
              {t('generateSheet')}
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}
