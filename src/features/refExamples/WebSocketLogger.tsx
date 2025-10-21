import { useEffect, useRef } from 'react'

export const WebSocketLogger = () => {
  const socketRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    const socket = new WebSocket('wss://echo.websocket.org')
    socketRef.current = socket

    const handleMessage = (event: MessageEvent) => {
      console.log('Получено сообщение:', event.data)
    }

    socket.addEventListener('message', handleMessage)
    socket.addEventListener('open', () => {
      console.log('WebSocket-соединение установлено')
    })
    socket.addEventListener('close', () => {
      console.log('WebSocket-соединение закрыто')
    })
    socket.addEventListener('error', (event) => {
      console.error('Ошибка WebSocket:', event)
    })

    return () => {
      socket.removeEventListener('message', handleMessage)
      socket.close()
      socketRef.current = null
    }
  }, [])

  return (
    <section>
      <h2>WebSocket-логгер</h2>
      <p>
        При монтировании открывается соединение WebSocket. Все сообщения сервера выводятся в
        консоль.
      </p>
    </section>
  )
}
