import React, { useEffect, useState } from "react";

export default function App() {
  const [msg, setMsg] = useState("Chargement...");

  useEffect(() => {
    // IMPORTANT :
    // - Dans le navigateur, on appelle l'API via localhost:3000 (port mappé par Docker)
    // - En prod, on mettrait une URL d’API dans une variable d’env VITE_API_URL
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";
    fetch(`${apiUrl}/api/hello`)
      .then(r => r.json())
      .then(d => setMsg(d.message))
      .catch(() => setMsg("Impossible de joindre l'API"));
  }, []);

  return (
    <main style={{maxWidth: 720, margin: "40px auto", fontFamily: "system-ui"}}>
      <h1>Test</h1>
      <p>Message depuis le backend :</p>
      <pre style={{padding: 16, background: "#f4f4f4", borderRadius: 8}}>
        {msg}
      </pre>
    </main>
  );
}
