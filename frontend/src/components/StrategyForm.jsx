import { useState } from "react";
import { runBacktest } from "../services/api";

export default function StrategyForm({ setResults }) {

  const [symbol, setSymbol] = useState("AAPL");
  const [fast, setFast] = useState(9);
  const [slow, setSlow] = useState(21);

  const handleSubmit = async () => {

    const data = await runBacktest({
      symbol,
      fast,
      slow,
      start: "2020-01-01",
      end: "2024-01-01"
    });

    setResults(data);
  };

  return (
    <div>
      <input value={symbol} onChange={e => setSymbol(e.target.value)} />
      <input value={fast} onChange={e => setFast(e.target.value)} />
      <input value={slow} onChange={e => setSlow(e.target.value)} />

      <button onClick={handleSubmit}>Run Backtest</button>
    </div>
  );
}