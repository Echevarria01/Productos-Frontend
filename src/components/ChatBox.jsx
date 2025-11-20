// src/components/ChatBox.jsx
import { useState } from "react";

export default function ChatBox({ onUserMessage, products }) {
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    onUserMessage(input);
    setInput("");
  };

  return (
    <div className="container mt-4">
      <div
        className="p-4 bg-light rounded-4 shadow-sm"
        style={{ maxWidth: "700px", margin: "0 auto" }}
      >
        <h3 className="fw-bold mb-3 text-center">🤖 Chat</h3>

        <div className="mb-3">
          <div className="bg-white p-3 rounded-3 shadow-sm">
            <strong>Bot:</strong> Aquí tienes opciones:
            {products.length > 0 && (
              <ul className="mt-2">
                {products.map((p) => (
                  <li key={p.id}>{p.nombre}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="input-group">
          <input
            className="form-control form-control-lg"
            placeholder="Escribe algo..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="btn btn-primary btn-lg" onClick={send}>
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
}
