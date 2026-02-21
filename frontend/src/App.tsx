import { useState, useRef, useEffect } from "react";

interface Message {
  sender: "user" | "bot";
  text: string;
}

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage: Message = { sender: "user", text: message };
    setChat((prev) => [...prev, userMessage]);
    setMessage("");
    setLoading(true);

    const response = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();

    const botMessage: Message = {
      sender: "bot",
      text: data.reply,
    };

    setChat((prev) => [...prev, botMessage]);
    setLoading(false);
  };

  return (
    <div
      style={{
        backgroundColor: "#0f172a",
        color: "white",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        padding: "40px 500px",
      }}
    >
      <div style={{ width: "100%", maxWidth: "900px" }}>
        <section style={{ textAlign: "center", marginBottom: "40px" }}>
          <h1 style={{ fontSize: "42px" }}>Deepak Puri</h1>
          <h2 style={{ color: "#38bdf8" }}>Full Stack Developer</h2>
        </section>

        <section
          style={{
            backgroundColor: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
          }}
        >
          <h3 style={{ marginBottom: "20px" }}>
            Ask My AI Assistant 🤖
          </h3>

          <div
            style={{
              maxHeight: "400px",
              overflowY: "auto",
              marginBottom: "15px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {chat.map((msg, index) => (
              <div
                key={index}
                style={{
                  alignSelf:
                    msg.sender === "user" ? "flex-end" : "flex-start",
                  backgroundColor:
                    msg.sender === "user" ? "#38bdf8" : "#334155",
                  padding: "10px 15px",
                  borderRadius: "12px",
                  maxWidth: "70%",
                }}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div
                style={{
                  alignSelf: "flex-start",
                  backgroundColor: "#334155",
                  padding: "10px 15px",
                  borderRadius: "12px",
                }}
              >
                AI is typing...
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Ask about my skills..."
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "6px",
                border: "none",
              }}
            />

            <button
              onClick={sendMessage}
              style={{
                padding: "10px 20px",
                borderRadius: "6px",
                border: "none",
                backgroundColor: "#38bdf8",
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;