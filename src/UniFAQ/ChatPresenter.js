import React from "react";

function ChatPresenter({ messages, onSend }) {
  return (
    <div>
      <div style={{ border: "1px solid #aaa", padding: 10, marginBottom: 10 }}>
        {messages.length === 0 ? (
          <p>Chưa có tin nhắn nào</p>
        ) : (
          messages.map((m) => <p key={m.id}>{m.text}</p>)
        )}
      </div>
      <button onClick={() => onSend("Xin chào!")}>Gửi tin nhắn</button>
    </div>
  );
}

export default ChatPresenter;