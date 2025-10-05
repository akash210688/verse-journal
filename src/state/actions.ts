import type { Action, VerseEntry } from './types'
import { sanitizeText } from '../utils/sanitizeText'

let _dispatch: React.Dispatch<Action> | null = null
export const setDispatch = (d: React.Dispatch<Action>) => { _dispatch = d }

const base = 'https://labs.bible.org/api/?type=json'
const randomURL = base + '&passage=random'

type ApiItem = { bookname:string; chapter:string; verse:string; text:string }

const normalize = (item: ApiItem) => {
  const ref = `${item.bookname} ${item.chapter}:${item.verse}`
  const text = sanitizeText(item.text)
  const entry: VerseEntry = {
    id: crypto.randomUUID(),
    ref,
    text,
    createdAt: Date.now(),
    source: 'random'
  }
  return entry
}

export async function fetchRandomVerse() {
  if(!_dispatch) return
  _dispatch({ type: 'SET_LOADING', payload: true })
  try{
    const res = await fetch(randomURL)
    if(!res.ok) throw new Error('Network error')
    const data: ApiItem[] = await res.json()
    const entry = normalize(data[0])
    _dispatch({ type: 'APPEND_RANDOM', payload: entry })
  }catch(e:any){
    _dispatch({ type: 'SET_ERROR', payload: { message: e?.message || 'Failed to fetch random verse', retryKind: 'random' } })
  }finally{
    _dispatch({ type: 'SET_LOADING', payload: false })
  }
}

export async function fetchSpecific(ref: string) {
  if(!_dispatch) return
  const url = base + '&passage=' + encodeURIComponent(ref.trim())
  _dispatch({ type: 'SET_LOADING', payload: true })
  try{
    const res = await fetch(url)
    if(!res.ok) throw new Error('Not found')
    const data: ApiItem[] = await res.json()
    const combinedText = sanitizeText(data.map(v => v.text).join(' '))
    const first = data[0]
    const canonical = first ? `${first.bookname} ${first.chapter}:${first.verse}` : ref.trim()
    _dispatch({ type: 'SET_SPECIFIC', payload: { ref: canonical, text: combinedText } })
  }catch(e:any){
    _dispatch({ type: 'SET_ERROR', payload: { message: e?.message || 'Failed to fetch specific verse', retryKind: 'specific', ref } })
  }finally{
    _dispatch({ type: 'SET_LOADING', payload: false })
  }
}
