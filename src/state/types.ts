export type SourceKind = 'random' | 'specific' | 'error'

export type VerseEntry = {
  id: string
  ref: string
  text: string
  createdAt: number
  source: SourceKind
  errorMessage?: string
  retryKind?: 'random' | 'specific'
}

export type State = {
  entries: VerseEntry[]
  focusRef: string | null
  loading: boolean
}

export type Action =
  | { type: 'APPEND_RANDOM'; payload: VerseEntry }
  | { type: 'SET_SPECIFIC'; payload: { ref: string; text: string } }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: { message: string; retryKind?: 'random' | 'specific'; ref?: string } }
  | { type: 'POP_LAST' }
