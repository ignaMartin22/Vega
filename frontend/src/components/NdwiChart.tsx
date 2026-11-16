import { CategoryScale, Chart as ChartJS, Legend, LineElement, LinearScale, PointElement, Tooltip } from "chart.js";
import { Line } from "react-chartjs-2";
import { fromScaled, type OnchainMeasurement } from "@vega/shared";
import { monthlySeries } from '../data/evolution';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export function NdwiChart({ series, threshold, selectedHash, onSelect, period }: { series: OnchainMeasurement[]; threshold?: number; selectedHash?: string; onSelect?: (hash: string) => void; period?: {from:string;to:string} }) {
  const slots = monthlySeries(series, period);
  const labels = slots.map(slot => slot.month);
  return (
    <Line
      options={{ responsive: true, maintainAspectRatio: false, animation: false,
        onClick: (_event, elements) => { const row = slots[elements[0]?.index]?.measurement; if(row) onSelect?.(row.dataHash); },
        scales: { y: { min: -1, max: 1, title: {display:true,text:'NDWI'} }, x: {ticks:{maxTicksLimit:9}} },
        plugins:{legend:{display:threshold !== undefined},tooltip:{callbacks:{title:items => {const row=slots[items[0]?.dataIndex]?.measurement;return row ? `Adquisición: ${new Date(row.timestamp*1000).toLocaleDateString('es-AR',{timeZone:'UTC'})}` : 'Sin observación';}}}}
      }}
      data={{
        labels,
        datasets: [
          { label: "NDWI", data: slots.map(slot => slot.measurement ? fromScaled(slot.measurement.ndwi) : null), spanGaps:false, borderColor: "#278f82", backgroundColor:'#278f82', pointRadius:slots.map(slot => slot.measurement?.dataHash === selectedHash ? 7 : 2), borderWidth:2 },
          ...(threshold === undefined ? [] : [{ label: "Umbral provisional", data: slots.map(() => fromScaled(threshold)), borderColor: "#b8864e", borderDash: [6, 4], pointRadius: 0 }]),
        ],
      }}
    />
  );
}
