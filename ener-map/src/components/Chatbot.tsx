import React, { useState } from "react";
import faq from "../data/faq.json";
import "./Chatbot.css";

const Chatbot: React.FC = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I can help explain how EnerMap works. Ask me a question or pick one below." }
  ]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { from: "user", text: input };
    const match = faq.find(f => input.toLowerCase().includes(f.question.toLowerCase().slice(0, 10)));
    const botMsg = match
      ? { from: "bot", text: match.answer }
      : { from: "bot", text: "Sorry, I don't have an answer for that. Try another question!" };
    setMessages([...messages, userMsg, botMsg]);
    setInput("");
  };

  const handleFaqClick = (q: string) => {
    setInput(q);
    setTimeout(handleSend, 100);
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`chatbot-msg chatbot-msg-${msg.from}`}>{msg.text}</div>
        ))}
      </div>
      <div className="chatbot-faqs">
        {faq.map((f, i) => (
          <button key={i} onClick={() => handleFaqClick(f.question)}>{f.question}</button>
        ))}
      </div>
      <div className="chatbot-input-row">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
          placeholder="Type your question..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

export default Chatbot;
