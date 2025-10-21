import { useRef } from 'react'
import type { FocusEvent } from 'react'

export const FocusTracker = () => {
  const firstInputRef = useRef<HTMLInputElement | null>(null)
  const secondInputRef = useRef<HTMLInputElement | null>(null)
  const focusCountRef = useRef(0)
  const displayRef = useRef<HTMLSpanElement | null>(null)

  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    const previous = event.relatedTarget as HTMLElement | null
    if (!previous) {
      return
    }

    const cameFromTrackedField =
      previous === firstInputRef.current || previous === secondInputRef.current

    if (cameFromTrackedField) {
      focusCountRef.current += 1
      const message = `Фокус переключился между полями ${focusCountRef.current} раз`
      console.log(message)

      if (displayRef.current) {
        displayRef.current.textContent = focusCountRef.current.toString()
      }
    }
  }

  const focusFirstInput = () => {
    firstInputRef.current?.focus()
  }

  return (
    <section>
      <h2>Отслеживание фокуса</h2>
      <p>Нажимайте кнопку или переключайтесь между полями, чтобы видеть переходы.</p>
      <div className="ref-examples__inputs">
        <label>
          Первое поле
          <input ref={firstInputRef} onFocus={handleFocus} placeholder="Первое значение" />
        </label>
        <label>
          Второе поле
          <input ref={secondInputRef} onFocus={handleFocus} placeholder="Второе значение" />
        </label>
      </div>
      <button type="button" onClick={focusFirstInput}>
        Перевести фокус на первое поле
      </button>
      <p>
        Переходов фокуса: <span ref={displayRef}>0</span>
      </p>
    </section>
  )
}
