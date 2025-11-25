function StatsBar({ attempts, best, range }) {
  return (
    <div className="stats">
      <div className="stat">Попыток: {attempts}</div>
      <div className="stat">Лучший результат: {best ?? '—'}</div>
      <div className="stat">
        Диапазон: {range.min}–{range.max}
      </div>
    </div>
  )
}

export default StatsBar
