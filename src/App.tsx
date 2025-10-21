import './App.css'
import { ClickTimer } from './features/refExamples/ClickTimer'
import { PreviousInput } from './features/refExamples/PreviousInput'
import { FocusTracker } from './features/refExamples/FocusTracker'
import { DebouncedLogger } from './features/refExamples/DebouncedLogger'
import { WebSocketLogger } from './features/refExamples/WebSocketLogger'

function App() {
  return (
    <main className="ref-examples">
      <header>
        <h1>Песочница useRef</h1>
      </header>
      <div className="ref-examples__grid">
        <ClickTimer />
        <PreviousInput />
        <FocusTracker />
        <DebouncedLogger />
        <WebSocketLogger />
      </div>
    </main>
  )
}

export default App
