import React, { useEffect } from 'react'
import { useVerseLedger } from '../state/VerseLedgerContext'
import { fetchRandomVerse, setDispatch } from '../state/actions'

const RandomLeaf: React.FC = () => {
  const { state, dispatch } = useVerseLedger()
  useEffect(()=>{ setDispatch(dispatch) },[dispatch])
  return (
    <button className="btn primary" onClick={()=>fetchRandomVerse()} disabled={state.loading}>
      Random {state.loading && <span className="loading-dot" />}
    </button>
  )
}
export default RandomLeaf
