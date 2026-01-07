import { useState } from "react";

export default function RaffleForm() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const draw = async () => {
    setLoading(true);
    const res = await fetch("http://localhost:3001/draw", {
      method: "POST",
    });
    setResult(await res.json());
    setLoading(false);
  };

  return (
    <div>
      <button onClick={draw} disabled={loading}>
        {loading ? "Drawing..." : "Draw Winner"}
      </button>

      {result && (
        <p>
          <strong>Winner:</strong> {result.winner} <br />
          <strong>Total Entries:</strong> {result.totalEntries}
        </p>
      )}
    </div>
  );
}
