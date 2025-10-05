import React from 'react'
import { VerseLedgerProvider, useVerseLedger } from './state/VerseLedgerContext'
import RandomLeaf from './components/RandomLeaf'
import SpecificLeaf from './components/SpecificLeaf'
import JournalView from './components/JournalView'

const Header: React.FC = () => {
  const { dispatch } = useVerseLedger()
  return (
    <div className="header">
      <div className="header-inner">
        <div className="title">Christian Teachings · Journal</div>
        <RandomLeaf />
        <SpecificLeaf />
        <button className="btn warn" onClick={()=>dispatch({type:'POP_LAST'})}>Undo last add</button>
      </div>
    </div>
  )
}

const App: React.FC = () => {
  return (
    <VerseLedgerProvider>
      <div className="app">
        <Header />
        <JournalView />
      </div>
    </VerseLedgerProvider>
  )
}
export default App
