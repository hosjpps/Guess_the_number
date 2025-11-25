function AttemptList({ history }) {
  if (!history.length) return null
  return (
    <div className="panel">
      <h2>Попытки</h2>
      <ul className="attempts">
        {history.map((a, i) => (
          <li key={i} className="attempt">
            <span className="attempt-value">{a.value}</span>
            <span className={`attempt-hint ${a.hint === 'угадано' ? 'ok' : ''}`}>{a.hint}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default AttemptList
