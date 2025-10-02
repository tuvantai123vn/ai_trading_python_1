import React, { useEffect, useRef } from 'react';
import { createChart } from 'lightweight-charts';

export default function Candles({ data }){
  const ref = useRef();

  useEffect(()=>{
    if(!ref.current) return;
    const chart = createChart(ref.current, { height: 360 });
    const cand = chart.addCandlestickSeries();
    const formatted = (data || []).map(d => ({
      time: Math.floor(d[0]/1000),
      open: parseFloat(d[1]),
      high: parseFloat(d[2]),
      low: parseFloat(d[3]),
      close: parseFloat(d[4])
    }));
    cand.setData(formatted);
    chart.timeScale().fitContent();
    return () => chart.remove();
  }, [data]);

  return <div ref={ref} />;
}
