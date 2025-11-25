function GuessControls({ value, onChange, onGuess, onNewGame, disabled, placeholder }) {
  const handleKey = (e) => {
    if (e.key === 'Enter') onGuess()
  }
  return (
    <div className="panel">
      <h2>Ваш ответ</h2>
      <div className="controls">
        <input
          type="number"
          className="input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKey}
          placeholder={placeholder}
        />
        <button className="btn primary" onClick={onGuess} disabled={disabled}>
          Проверить
        </button>
        <button className="btn" onClick={onNewGame}>
          Новая игра
        </button>
      </div>
    </div>
  )
}

export default GuessControls
