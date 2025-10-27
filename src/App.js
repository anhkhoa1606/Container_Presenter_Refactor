import React from "react";
import ChatContainer from "./UniFAQ/ChatContainer";
import ReadingContainer from "./MockTest/ReadingContainer";

function App() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Container–Presenter Refactor Demo</h1>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>UniFAQ Chat</h2>
        <ChatContainer />
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>MockTest Reading</h2>
        <ReadingContainer />
      </section>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Segoe UI, Arial, sans-serif",
    backgroundColor: "#f4f7fb",
    minHeight: "100vh",
    padding: "40px",
    color: "#333",
  },
  title: {
    textAlign: "center",
    marginBottom: "50px",
    fontSize: "2.2rem",
    color: "#2c3e50",
    textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
  },
  section: {
    maxWidth: "700px",
    margin: "0 auto 40px",
    backgroundColor: "#fff",
    padding: "25px 35px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    transition: "transform 0.3s ease",
  },
  subtitle: {
    marginBottom: "15px",
    borderBottom: "2px solid #3498db",
    paddingBottom: "5px",
    color: "#3498db",
  },
};

export default App;
