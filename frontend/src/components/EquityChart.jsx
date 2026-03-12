import { createChart } from "lightweight-charts";
import { useEffect, useRef } from "react";

export default function EquityChart({ data }) {

  const ref = useRef();

  useEffect(() => {

    const chart = createChart(ref.current, { width: 600, height: 300 });

    const series = chart.addLineSeries();

    const formatted = data.map((v, i) => ({
      time: i,
      value: v
    }));

    series.setData(formatted);

  }, [data]);

  return <div ref={ref}></div>;
}