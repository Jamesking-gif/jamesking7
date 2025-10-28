import data from './BackendConfig.json'

export const writingKind = data.writingKind
export const randomAdjective = data.randomAdjective
export const hangulNumber = data.hangulNumber
export const writingsPerApplication:Record<string, number> = data.writingsPerApplication
export const autoSaveAfter = data.autoSaveAfter
export const maxCharacterCount = data.maxCharacterCount
export const minCharacterCount = data.minCharacterCount
export const dev = data.dev