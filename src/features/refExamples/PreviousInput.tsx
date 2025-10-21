import { useEffect, useRef } from 'react'
import type { ChangeEvent } from 'react'

interface InputHistory {
  current: string
  previous: string
}

const emptyDisplay = '—'

export const PreviousInput = () => {
  const historyRef = useRef<InputHistory>({ current: '', previous: '' })
  const currentDisplayRef = useRef<HTMLSpanElement | null>(null)
  const previousDisplayRef = useRef<HTMLSpanElement | null>(null)

  useEffect(() => {
    if (currentDisplayRef.current) {
      currentDisplayRef.current.textContent = emptyDisplay
    }
    if (previousDisplayRef.current) {
      previousDisplayRef.current.textContent = emptyDisplay
    }
  }, [])

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value
    const history = historyRef.current

    history.previous = history.current
    history.current = nextValue

    if (currentDisplayRef.current) {
      currentDisplayRef.current.textContent = history.current || emptyDisplay
    }
    if (previousDisplayRef.current) {
      previousDisplayRef.current.textContent = history.previous || emptyDisplay
    }
  }

  return (
    <section>
      <h2>Предыдущее значение</h2>
      <label>
        <input defaultValue="" onChange={handleChange} />
      </label>
      <p>
        Текущее значение: <span ref={currentDisplayRef}>{emptyDisplay}</span>
      </p>
      <p>
        Предыдущее значение: <span ref={previousDisplayRef}>{emptyDisplay}</span>
      </p>
    </section>
  )
}
