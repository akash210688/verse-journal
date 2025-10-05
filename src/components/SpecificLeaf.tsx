import React, { useEffect, useState } from 'react'
import { useVerseLedger } from '../state/VerseLedgerContext'
import { fetchSpecific, setDispatch } from '../state/actions'

const SpecificLeaf: React.FC = () => {
  const { state, dispatch } = useVerseLedger()
  const [ref, setRef] = useState('Enter here please')

  useEffect(()=>{ setDispatch(dispatch) },[dispatch])

  const go = () => { if(ref.trim()) fetchSpecific(ref) }

  return (
    <div style={{display:'flex', gap:8, alignItems:'center'}}>
      <input
        className="input"
        
        value={ref}
        onChange={e=>setRef(e.target.value)}
        onKeyDown={e=>{ if(e.key==='Enter') go() }}
      />
      <button className="btn" onClick={go} disabled={state.loading}>Specific</button>
    </div>
  )
}
export default SpecificLeaf
