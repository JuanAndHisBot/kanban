import { useEffect, useState } from "react";

export function App() {
  const [status, setStatus] = useState<string>("checking...");

  useEffect(() => {
    fetch("/health")
      .then((res) => res.json())
      .then((data: { status: string }) => setStatus(data.status))
      .catch(() => setStatus("unreachable"));
  }, []);

  return (
    <main>
      <h1>Encrypted Kanban</h1>
      <p>API status: {status}</p>
    </main>
  );
}
