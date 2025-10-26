import React, { useState } from "react";
import ChatPresenter from "./ChatPresenter";

function ChatContainer() {
  const [messages, setMessages] = useState([]);

  const sendMessage = (text) => {
    setMessages((prev) => [...prev, { id: Date.now(), text }]);
  };

  return <ChatPresenter messages={messages} onSend={sendMessage} />;
}

export default ChatContainer;