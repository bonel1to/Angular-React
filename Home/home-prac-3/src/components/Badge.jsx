function Badge({ text, color = '#eef2ff' }) {
  return (
    <span className="badge" style={{ backgroundColor: color }}>
      {text}
    </span>
  )
}

export default Badge
