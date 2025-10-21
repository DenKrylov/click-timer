import { useEffect, useRef } from 'react'
import type { ChangeEvent } from 'react'

export const DebouncedLogger = () => {
  const valueRef = useRef('')
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => () => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value
    valueRef.current = nextValue

    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {
      console.log(`Зафиксировано значение "${nextValue}" через 1 секунду`)
      timeoutRef.current = null
    }, 1000)
  }

  return (
    <section>
      <h2>Отложенный логгер</h2>
      <p>Вводите текст, а лог появится через секунду после остановки ввода.</p>
      <label>
        Поисковый запрос
        <input onChange={handleChange} placeholder="Введите что-нибудь..." />
      </label>
    </section>
  )
}
