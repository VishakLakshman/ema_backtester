import { useState } from "react";
import StrategyForm from "../components/StrategyForm";
import EquityChart from "../components/EquityChart";

export default function Dashboard() {

  const [results, setResults] = useState(null);

  return (
    <div>

      <StrategyForm setResults={setResults} />

      {results && <EquityChart data={results.equity_curve} />}

    </div>
  );
}