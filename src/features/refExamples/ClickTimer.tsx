import { useRef } from 'react'

interface ClickData {
  startTime: number | null
  clickCount: number
}

export const ClickTimer = () => {
  const clickDataRef = useRef<ClickData>({
    startTime: null,
    clickCount: 0,
  })

  const handleClick = () => {
    const data = clickDataRef.current
    const now = Date.now()

    if (data.startTime === null) {
      data.startTime = now
    }

    data.clickCount += 1

    const elapsed = now - data.startTime
    console.log(`Прошло: ${elapsed} мс; всего кликов: ${data.clickCount}`)
  }

  return (
    <section>
      <h2>Таймер кликов</h2>
      <p>Нажимайте на кнопку, чтобы увидеть время в консоли.</p>
      <button onClick={handleClick}>Кликни меня</button>
    </section>
  )
}
