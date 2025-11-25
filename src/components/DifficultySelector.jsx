function DifficultySelector({ difficulties, selectedKey, onChange }) {
  return (
    <div className="panel">
      <h2>Сложность</h2>
      <div className="buttons">
        {difficulties.map((d) => (
          <button
            key={d.key}
            className={`btn ${selectedKey === d.key ? 'active' : ''}`}
            onClick={() => onChange(d.key)}
          >
            {d.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default DifficultySelector
