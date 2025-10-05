import React, { createContext, useContext, useMemo, useReducer } from 'react'
import type { Action, State, VerseEntry } from './types'

const initial: State = { entries: [], focusRef: null, loading: false }

function reducer(state: State, action: Action): State{
  switch(action.type){
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'APPEND_RANDOM':
      return { ...state, entries: [...state.entries, action.payload] }
    case 'SET_SPECIFIC': {
      const pinned: VerseEntry = {
        id: 'pinned-specific',
        ref: action.payload.ref,
        text: action.payload.text,
        createdAt: Date.now(),
        source: 'specific'
      }
      const withoutOldPinned = state.entries.filter(e => e.source !== 'specific')
      return { ...state, entries: [pinned, ...withoutOldPinned] }
    }
    case 'SET_ERROR': {
      const note: VerseEntry = {
        id: 'err-' + Math.random().toString(36).slice(2),
        ref: 'Network error',
        text: action.payload.message,
        createdAt: Date.now(),
        source: 'error',
        retryKind: action.payload.retryKind
      }
      return { ...state, entries: [...state.entries, note] }
    }
    case 'POP_LAST': {
      const i = [...state.entries].reverse().findIndex(e => e.source === 'random')
      if(i === -1) return state
      const cut = state.entries.length - 1 - i
      return { ...state, entries: state.entries.filter((_,idx) => idx !== cut) }
    }
    default: return state
  }
}

const Ctx = createContext<{ state: State; dispatch: React.Dispatch<Action> }|null>(null)

export function useVerseLedger(){
  const ctx = useContext(Ctx)
  if(!ctx) throw new Error('VerseLedgerContext missing')
  return ctx
}

export const VerseLedgerProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initial)
  const value = useMemo(()=>({state, dispatch}),[state])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
