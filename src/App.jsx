import { useState, useRef } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(0)
  const intervalRef = useRef(null)

  const start = () => {
    if (intervalRef.current !== null) return

    intervalRef.current = setInterval(() => {
      setTime(prev => prev + 1)
    }, 1000)
  }

  const stop = () => {
    clearInterval(intervalRef.current)
    intervalRef.current = null
  }

  const reset = () => {
    clearInterval(intervalRef.current)
    intervalRef.current = null
    setTime(0)
  }

  const formatTime = (t) => {
    const hrs = String(Math.floor(t / 3600)).padStart(2, '0')
    const mins = String(Math.floor((t % 3600) / 60)).padStart(2, '0')
    const secs = String(t % 60).padStart(2, '0')
    return `${hrs}:${mins}:${secs}`
  }

  return (
    <div className="container">
      <h1>Stop Watch</h1>

      <h3>{formatTime(time)}</h3>

      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}

export default App