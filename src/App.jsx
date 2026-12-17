import { useState } from 'react'
import './App.css'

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

export default function App() {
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
              <p className="eyebrow">Raspadinha</p>
              <h1>Sua cartela</h1>
              <p className="description">
                Clique em um quadrado para raspar e revelar o que tem por baixo.
              </p>
            </div>
            <p className="progress" aria-live="polite">
              {revealedCount} de {sheet.length} revelados
            </p>
          </div>

          <div className="scratch-grid" aria-label="Cartela de raspadinha">
            {sheet.map((card, index) => (
              <div className="scratch-card" key={card.id}>
                <div className="scratch-content" aria-hidden={!card.revealed}>
                  <span className="scratch-value">{card.value}</span>
                </div>
                <button
                  type="button"
                  className={[
                    'scratch-cover',
                    card.revealed ? 'scratch-cover-revealed' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => revealCard(card.id)}
                  disabled={card.revealed}
                  aria-label={
                    card.revealed
                      ? `Item ${index + 1} revelado: ${card.value}`
                      : `Raspar item ${index + 1}`
                  }
                >
                  <span className="scratch-cover-inner">
                    <span className="scratch-cover-mark">?</span>
                    <span className="scratch-cover-text">Raspe aqui</span>
                  </span>
                </button>
              </div>
            ))}
          </div>

          <div className="actions">
            <button type="button" className="button button-secondary" onClick={resetSheet}>
              Voltar e editar
            </button>
            <div className="actions-right">
              <button type="button" className="button button-secondary" onClick={reshuffle}>
                Embaralhar
              </button>
              <button type="button" className="button button-primary" onClick={revealAll}>
                Revelar tudo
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
        <p className="eyebrow">Raspadinha</p>
        <h1>Crie sua cartela</h1>
        <p className="description">
          Adicione os textos que vão aparecer nas raspadinhas. Você pode incluir
          quantos itens quiser.
        </p>

        <form className="form" onSubmit={handleSubmit}>
          <div className="items">
            {items.map((item, index) => (
              <div className="item-row" key={item.id}>
                <label className="field" htmlFor={`item-${item.id}`}>
                  <span className="field-label">Item {index + 1}</span>
                  <input
                    id={`item-${item.id}`}
                    className="input"
                    type="text"
                    value={item.value}
                    onChange={(event) =>
                      handleItemChange(item.id, event.target.value)
                    }
                    placeholder="Ex.: Vale um café"
                    maxLength={120}
                  />
                </label>
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remover item ${index + 1}`}
                  title="Remover item"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="actions">
            <button type="button" className="button button-secondary" onClick={addItem}>
              + Adicionar item
            </button>
            <button type="submit" className="button button-primary" disabled={!hasItems}>
              Gerar cartela
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}
