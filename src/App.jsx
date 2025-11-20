import { useState, useRef, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef(null);

  const suggestions = [
    "Buscar celulares 📱",
    "Laptops 💻",
    "Auriculares 🎧",
    "Televisores 📺",
  ];

  const scrollToBottom = () =>
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });

  useEffect(scrollToBottom, [messages, typing]);

  // --- EFECTO CHATGPT (escritura progresiva) ---
  const typeWriter = (text, callback) => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        callback(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 12);
  };

  const sendMessage = async (customText) => {
    const userText = customText || input.trim();
    if (!userText) return;

    const userMsg = { from: "user", text: userText };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTyping(true);

    try {
      const res = await fetch(
        `http://localhost:8000/api/productos/buscar/?q=${userText}`
      );
      const data = await res.json();

      setTyping(false);

      if (!data || data.length === 0) {
        animateBotResponse("No encontré productos con esa búsqueda 😕");
        return;
      }

      const productCards = data.map((p) => ({
        type: "product",
        title: p.nombre,
        price: p.precio,
        category: p.categoria,
        image:
          p.imagen ||
          "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
      }));

      // Mensaje inicial del bot
      animateBotResponse("Aquí tienes algunas opciones:");

      // Mostrar productos después
      setTimeout(() => {
        setMessages((prev) => [...prev, ...productCards]);
      }, 1200);
    } catch {
      animateBotResponse("❌ Error al consultar la API.");
      setTyping(false);
    }
  };

  const animateBotResponse = (fullText) => {
    let temp = "";
    const botMsg = { from: "bot", text: "" };
    setMessages((prev) => [...prev, botMsg]);

    typeWriter(fullText, (partial) => {
      temp = partial;
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1].text = temp;
        return updated;
      });
    });
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{
        height: "100vh",
        backgroundColor: "#121212",
        color: "white",
        padding: 20,
      }}
    >
      <div
        className="card shadow-lg p-4 fade-in"
        style={{
          width: "100%",
          maxWidth: "750px",
          backgroundColor: "#1E1E1E",
          borderRadius: "20px",
        }}
      >
        <h2 className="fw-bold text-center mb-4 text-info">
          🤖 Chatbot Recomendador
        </h2>

        {/* BOTONES DE SUGERENCIAS */}
        <div className="mb-2 d-flex gap-2 flex-wrap justify-content-center">
          {suggestions.map((s, i) => (
            <button
              key={i}
              className="btn btn-outline-info rounded-pill px-3 py-1"
              onClick={() => sendMessage(s)}
            >
              {s}
            </button>
          ))}
        </div>

        {/* CHAT SCROLL */}
        <div
          className="p-3 mb-3"
          style={{
            height: "430px",
            overflowY: "auto",
            backgroundColor: "#0D0D0D",
            borderRadius: "15px",
            border: "1px solid #333",
          }}
        >
          {messages.map((msg, i) => (
            <div key={i}>
              {/* MENSAJE DE TEXTO */}
              {msg.type !== "product" && (
                <div
                  className={`d-flex mb-3 fade-in ${
                    msg.from === "user"
                      ? "justify-content-end"
                      : "justify-content-start"
                  }`}
                >
                  {msg.from === "bot" && (
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/4712/4712100.png"
                      style={avatarStyle}
                    />
                  )}

                  <div
                    className="p-3 rounded-4 shadow-sm"
                    style={{
                      maxWidth: "75%",
                      backgroundColor:
                        msg.from === "user" ? "#0dcaf0" : "#1F1F1F",
                      color: msg.from === "user" ? "black" : "white",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {msg.text}
                  </div>

                  {msg.from === "user" && (
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/1946/1946429.png"
                      style={avatarStyle}
                    />
                  )}
                </div>
              )}

              {/* CARD DE PRODUCTO */}
              {msg.type === "product" && (
                <div className="fade-in mb-3">
                  <div
                    className="card text-white"
                    style={{
                      backgroundColor: "#1F1F1F",
                    }}
                  >
                    <img
                      src={msg.image}
                      style={{
                        height: "130px",
                        objectFit: "contain",
                        backgroundColor: "#000",
                      }}
                    />
                    <div className="card-body">
                      <h5>{msg.title}</h5>
                      <p className="text-info fw-bold">$ {msg.price}</p>
                      <span className="badge bg-secondary">
                        {msg.category}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* INDICADOR "ESCRIBIENDO" */}
          {typing && (
            <div className="d-flex mb-3 fade-in">
              <img
                src="https://cdn-icons-png.flaticon.com/512/4712/4712100.png"
                style={avatarStyle}
              />
              <div className="typing-bubble">
                <div className="typing-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}

          <div ref={chatEndRef}></div>
        </div>

        {/* INPUT */}
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            style={inputStyle}
            placeholder="Haz una consulta…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />

          <button className="btn btn-info fw-bold" onClick={() => sendMessage()}>
            Enviar
          </button>
        </div>
      </div>

      {/* CSS */}
      <style>{cssStyles}</style>
    </div>
  );
}

// ESTILOS EXTRA
const avatarStyle = {
  width: 40,
  height: 40,
  margin: "0 10px",
  borderRadius: "50%",
  border: "2px solid #0dcaf0",
};

const inputStyle = {
  backgroundColor: "#222",
  color: "white",
  border: "1px solid #444",
};

const cssStyles = `
.fade-in {
  animation: fadeIn 0.4s ease-in-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
.typing-bubble {
  background: #1F1F1F;
  border-radius: 12px;
  padding: 10px 15px;
}
.typing-dots {
  display: flex;
  gap: 6px;
}
.typing-dots span {
  width: 8px;
  height: 8px;
  background-color: #0dcaf0;
  border-radius: 50%;
  opacity: 0.3;
  animation: blink 1.4s infinite;
}
.typing-dots span:nth-child(2) { animation-delay: 0.2s; }
.typing-dots span:nth-child(3) { animation-delay: 0.4s; }
@keyframes blink {
  0% { opacity: 0.2; }
  50% { opacity: 1; }
  100% { opacity: 0.2; }
}
`;
