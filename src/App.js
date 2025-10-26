import React from "react";
import ChatContainer from "./UniFAQ/ChatContainer";
import ReadingContainer from "./MockTest/ReadingContainer";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Container–Presenter Refactor Demo</h1>

      <section style={{ marginBottom: 40 }}>
        <h2>UniFAQ Chat</h2>
        <ChatContainer />
      </section>

      <section>
        <h2>MockTest Reading</h2>
        <ReadingContainer />
      </section>
    </div>
  );
}

export default App;