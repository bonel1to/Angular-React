import { useState } from 'react'
import { usePrevious } from '../hooks/usePrevious.js'

function PreviousDemo() {
  const [count, setCount] = useState(0)
  const previousCount = usePrevious(count)

  return (
    <section className="small-demo">
      <h2>usePrevious</h2>
      <p>Сейчас: {count} · До этого: {previousCount ?? '—'}</p>
      <button className="plain-button" onClick={() => setCount((value) => value + 1)}>+1</button>
    </section>
  )
}

export default PreviousDemo
