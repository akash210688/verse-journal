import React from 'react'
import { useVerseLedger } from '../state/VerseLedgerContext'
import type { VerseEntry } from '../state/types'
import { fetchRandomVerse, fetchSpecific } from '../state/actions'

function sameDay(a: number, b: number){
  const da = new Date(a), db = new Date(b)
  return da.getFullYear()===db.getFullYear() && da.getMonth()===db.getMonth() && da.getDate()===db.getDate()
}

const Card: React.FC<{e: VerseEntry}> = ({ e }) => {
  if(e.source==='error'){
    return (
      <div className="card error">
        <div className="ref">Something went wrong</div>
        <div style={{marginBottom:8}}>{e.text}</div>
        <div style={{display:'flex', gap:8}}>
          {e.retryKind==='random' && <button className="btn" onClick={()=>fetchRandomVerse()}>Retry Random</button>}
        </div>
      </div>
    )
  }
  const pinned = e.source==='specific'
  return (
    <div className={`card ${pinned?'pinned':''}`}>
      <div className="ref">{e.ref}</div>
      <div>{e.text}</div>
    </div>
  )
}

const JournalView: React.FC = () => {
  const { state } = useVerseLedger()

  const pinned = state.entries.find(e => e.source==='specific')
  const timeline = state.entries.filter(e => e.source!=='specific')

  const children = timeline.reduce<React.ReactNode[]>((acc, cur, idx, arr)=>{
    const prev = arr[idx-1]
    if(!prev || !sameDay(prev.createdAt, cur.createdAt)){
      const d = new Date(cur.createdAt).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'})
      acc.push(<div key={'sep-'+cur.id} className="date-sep">{d}</div>)
    }
    acc.push(<Card key={cur.id} e={cur}/>)
    return acc
  }, [])

  return (
    <div className="journal">
      {pinned && <Card e={pinned} />}
      {children}
    </div>
  )
}
export default JournalView
