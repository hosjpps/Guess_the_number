import { useEffect, useMemo, useState } from 'react'
import './App.css'
import DifficultySelector from './components/DifficultySelector.jsx'
import GuessControls from './components/GuessControls.jsx'
import AttemptList from './components/AttemptList.jsx'
import StatsBar from './components/StatsBar.jsx'

const DIFFICULTIES = [
  { key: 'easy', label: 'Лёгкий', min: 1, max: 50 },
  { key: 'normal', label: 'Обычный', min: 1, max: 100 },
  { key: 'hard', label: 'Сложный', min: 1, max: 500 },
]

function App() {
  const [difficultyKey, setDifficultyKey] = useState(
    () => localStorage.getItem('kr4_difficulty') || 'normal'
  )
  const range = useMemo(
    () => DIFFICULTIES.find((d) => d.key === difficultyKey),
    [difficultyKey]
  )
  const [target, setTarget] = useState(() =>
    Math.floor(Math.random() * (range.max - range.min + 1)) + range.min
  )
  const [value, setValue] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [message, setMessage] = useState('')
  const [history, setHistory] = useState([])
  const [gameOver, setGameOver] = useState(false)
  const [best, setBest] = useState(() => {
    try {
      const raw = localStorage.getItem('kr4_best')
      return raw ? JSON.parse(raw) : {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    localStorage.setItem('kr4_difficulty', difficultyKey)
  }, [difficultyKey])

  const startNewGame = (keepDifficulty = true) => {
    const d = keepDifficulty ? range : DIFFICULTIES.find((x) => x.key === difficultyKey)
    const next = Math.floor(Math.random() * (d.max - d.min + 1)) + d.min
    setTarget(next)
    setValue('')
    setAttempts(0)
    setMessage('')
    setHistory([])
    setGameOver(false)
  }

  const handleDifficultyChange = (key) => {
    setDifficultyKey(key)
    const d = DIFFICULTIES.find((x) => x.key === key)
    const next = Math.floor(Math.random() * (d.max - d.min + 1)) + d.min
    setTarget(next)
    setValue('')
    setAttempts(0)
    setMessage('')
    setHistory([])
    setGameOver(false)
  }

  const handleGuess = () => {
    const num = Number(value)
    if (!Number.isFinite(num)) return
    if (num < range.min || num > range.max) {
      setMessage(`Введите число от ${range.min} до ${range.max}`)
      return
    }
    const nextAttempts = attempts + 1
    setAttempts(nextAttempts)
    if (num === target) {
      setMessage(`Угадано за ${nextAttempts} попыток`)
      setGameOver(true)
      const currentBest = best[difficultyKey]
      const improved = !currentBest || nextAttempts < currentBest
      if (improved) {
        const updated = { ...best, [difficultyKey]: nextAttempts }
        setBest(updated)
        localStorage.setItem('kr4_best', JSON.stringify(updated))
      }
      setHistory((h) => [...h, { value: num, hint: 'угадано' }])
      return
    }
    const hint = num < target ? 'больше' : 'меньше'
    setMessage(`Загаданное число ${hint}`)
    setHistory((h) => [...h, { value: num, hint }])
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Мини-игра «Угадай число»</h1>
        <p>
          Диапазон: {range.min}–{range.max}
        </p>
      </header>

      <main className="app-main">
        <DifficultySelector
          difficulties={DIFFICULTIES}
          selectedKey={difficultyKey}
          onChange={handleDifficultyChange}
        />

        <StatsBar attempts={attempts} best={best[difficultyKey]} range={range} />

        <GuessControls
          value={value}
          onChange={setValue}
          onGuess={handleGuess}
          onNewGame={() => startNewGame(true)}
          disabled={gameOver}
          placeholder={`Число от ${range.min} до ${range.max}`}
        />

        {message && <div className="message">{message}</div>}

        <AttemptList history={history} />
      </main>
    </div>
  )
}

export default App
