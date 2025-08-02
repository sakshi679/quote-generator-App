import React, { useState, useEffect } from "react";

function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://zenquotes.io/api/random");
      const data = await res.json();
      const randomQuote = {
        content: data[0].q,
        author: data[0].a
      };
      setQuote(randomQuote);
    } catch (error) {
      console.log("Error fetching quote:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchQuote();
    const interval = setInterval(fetchQuote, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "50px", fontFamily: "sans-serif" }}>
      <h1>📜 Daily Quote Generator</h1>

      {loading ? (
        <div style={{ fontSize: "24px", marginTop: "40px" }}>⏳ Loading...</div>
      ) : (
        quote && (
          <div style={{ maxWidth: "600px", margin: "40px auto", fontSize: "20px" }}>
            <p style={{ fontStyle: "italic", color: "#555" }}>"{quote.content}"</p>
            <p style={{ marginTop: "10px", fontWeight: "bold" }}>— {quote.author}</p>
          </div>
        )
      )}

      <button onClick={fetchQuote} style={{ marginTop: "20px", padding: "10px 20px", fontSize: "16px" }}>
        🔁 Get New Quote
      </button>
    </div>
  );
}

export default App;
