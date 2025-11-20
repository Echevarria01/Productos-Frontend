import React, { useState } from 'react'

export default function Chat() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  const send = async () => {
    if (!input.trim()) return
    const userMsg = { sender: 'user', text: input }
    setMessages(m => [...m, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('http://localhost:3001/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      })
      const data = await res.json()
      const botMsg = { sender: 'bot', text: data.reply, matches: data.matches }
      setMessages(m => [...m, botMsg])
    } catch (err) {
      setMessages(m => [...m, { sender: 'bot', text: 'Error en la conexión' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="chat-container">
      <div className="messages">
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.sender}`}>
            <div>{m.text}</div>
            {m.matches && m.matches.length > 0 && (
              <div className="cards">
                {m.matches.map(p => (
                  <div key={p.id} className="card">
                    <div className="card-name">{p.name}</div>
                    <div className="card-price">$ {p.price}</div>
                    <div className="card-tags">{p.tags.join(', ')}</div>
                    <button>Ver</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="input">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder='Ej: "Busco una guitarra para metal, presupuesto 150000"'
        />
        <button onClick={send} disabled={loading}>{loading ? '...' : 'Enviar'}</button>
      </div>
    </div>
  )
}
