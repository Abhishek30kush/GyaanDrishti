import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import './StatsChart.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const chartDefaults = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: '#94a3b8',
        font: { family: 'Inter', size: 12 },
        padding: 16
      }
    },
    tooltip: {
      backgroundColor: 'rgba(17, 24, 39, 0.9)',
      titleColor: '#f1f5f9',
      bodyColor: '#94a3b8',
      borderColor: 'rgba(255,255,255,0.1)',
      borderWidth: 1,
      cornerRadius: 8,
      padding: 12,
      titleFont: { family: 'Inter', weight: '600' },
      bodyFont: { family: 'Inter' }
    }
  },
  scales: {
    x: {
      ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } },
      grid: { color: 'rgba(255,255,255,0.05)' }
    },
    y: {
      ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } },
      grid: { color: 'rgba(255,255,255,0.05)' }
    }
  }
};

export default function StatsChart({ data }) {
  // Support standard Chart.js dataset formats provided by charts.js
  const chartConfig = {
    labels: data.labels,
    datasets: data.datasets.map(ds => ({
      ...ds,
      borderWidth: ds.type === 'line' || data.type === 'line' ? 3 : 0,
      borderRadius: (!ds.type || ds.type === 'bar') ? 8 : 0,
      fill: ds.type === 'line' || data.type === 'line',
      tension: 0.4,
      pointBackgroundColor: (ds.type === 'line' || data.type === 'line') ? ds.borderColor : undefined,
      pointBorderColor: (ds.type === 'line' || data.type === 'line') ? '#fff' : undefined,
      pointBorderWidth: (ds.type === 'line' || data.type === 'line') ? 2 : undefined,
    }))
  };

  const options = { ...chartDefaults };
  const type = data.datasets?.[0]?.type || data.type || 'bar';

  if (type === 'doughnut') {
    delete options.scales;
    options.cutout = '60%';
  }

  const ChartComponent = type === 'bar' ? Bar : type === 'doughnut' ? Doughnut : Line;

  return (
    <motion.div
      className="chart-wrapper"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="chart-header">
        <h3>{data.title}</h3>
        <p>{data.subtitle || ''}</p>
      </div>
      <div className="chart-canvas-wrapper" style={{ height: '300px', width: '100%', position: 'relative' }}>
        <ChartComponent data={chartConfig} options={options} />
      </div>
    </motion.div>
  );
}
