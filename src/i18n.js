import { createContext, useContext } from 'react'

export const messages = {
  'pt-BR': {
    documentTitle: 'Raspadinha',
    appName: 'Raspadinha',
    createTitle: 'Crie sua cartela',
    createDescription:
      'Adicione os textos que vão aparecer nas raspadinhas. Você pode incluir quantos itens quiser.',
    itemLabel: (number) => `Item ${number}`,
    itemPlaceholder: 'Ex.: Vale um café',
    removeItem: (number) => `Remover item ${number}`,
    addItem: '+ Adicionar item',
    generateSheet: 'Gerar cartela',
    sheetTitle: 'Sua cartela',
    sheetDescription:
      'Clique em um quadrado para raspar e revelar o que tem por baixo.',
    revealedProgress: ({ revealed, total }) =>
      `${revealed} de ${total} revelados`,
    sheetAriaLabel: 'Cartela de raspadinha',
    scratchItem: (number) => `Raspar item ${number}`,
    revealedItem: (number, value) => `Item ${number} revelado: ${value}`,
    scratchHere: 'Raspe aqui',
    scratching: 'Raspando...',
    backToEdit: 'Voltar e editar',
    shuffle: 'Embaralhar',
    revealAll: 'Revelar tudo',
  },
  'en-US': {
    documentTitle: 'Scratch Card',
    appName: 'Scratch Card',
    createTitle: 'Create your scratch card',
    createDescription:
      'Add the texts that will appear under the scratch areas. You can include as many items as you like.',
    itemLabel: (number) => `Item ${number}`,
    itemPlaceholder: 'E.g.: A coffee voucher',
    removeItem: (number) => `Remove item ${number}`,
    addItem: '+ Add item',
    generateSheet: 'Generate card',
    sheetTitle: 'Your scratch card',
    sheetDescription: 'Click a square to scratch it and reveal what is underneath.',
    revealedProgress: ({ revealed, total }) => `${revealed} of ${total} revealed`,
    sheetAriaLabel: 'Scratch card',
    scratchItem: (number) => `Scratch item ${number}`,
    revealedItem: (number, value) => `Item ${number} revealed: ${value}`,
    scratchHere: 'Scratch here',
    scratching: 'Scratching...',
    backToEdit: 'Back to edit',
    shuffle: 'Shuffle',
    revealAll: 'Reveal all',
  },
}

export function detectLocale() {
  if (typeof navigator === 'undefined') return 'en-US'

  const languages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language]

  for (const language of languages) {
    if (!language) continue

    const baseLanguage = language.toLowerCase().split('-')[0]
    if (baseLanguage === 'pt') return 'pt-BR'
    if (baseLanguage === 'en') return 'en-US'
  }

  return 'en-US'
}

export const I18nContext = createContext(null)

export function useI18n() {
  const context = useContext(I18nContext)

  if (!context) {
    throw new Error('useI18n must be used inside I18nProvider')
  }

  return context
}
