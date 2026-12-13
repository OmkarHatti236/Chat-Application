
import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("Omkar");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [connected, setConnected] = useState(false);

  const socketRef = useRef(null);

  useEffect(() => {
    const socket = new WebSocket("ws://127.0.0.1:8000/ws");

    socketRef.current = socket;

    socket.onopen = () => {
      setConnected(true);
    };

    socket.onmessage = (event) => {
      setMessages((previous) => [
        ...previous,
        event.data
      ]);
    };

    socket.onclose = () => {
      setConnected(false);
    };

    return () => {
      socket.close();
    };
  }, []);

  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(`${username}: ${message}`);
      setMessage("");
    }
  };

  return (
    <div className="container">
      <div className="chat-box">

        <h2>Simple Chat App</h2>

        <p>
          Status:
          {connected ? " 🟢 Connected" : " 🔴 Disconnected"}
        </p>

        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Your name"
        />

        <div className="messages">
          {messages.map((msg, index) => (
            <div className="message" key={index}>
              {msg}
            </div>
          ))}
        </div>

        <form onSubmit={sendMessage}>
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
          />

          <button type="submit">Send</button>
        </form>

      </div>
    </div>
  );
}

export default App;
