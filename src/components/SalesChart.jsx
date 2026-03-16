import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip)

const labels = ['08h','09h','10h','11h','12h','13h','14h','15h']
const values = [2800, 6400, 9200, 13500, 16000, 10800, 7400, 4200]
const peakIndex = values.indexOf(Math.max(...values))

export default function SalesChart() {
  const data = {
    labels,
    datasets: [{
      data: values,
      backgroundColor: values.map((_, i) => i === peakIndex ? '#2563eb' : '#e0e7ff'),
      hoverBackgroundColor: values.map((_, i) => i === peakIndex ? '#1d4ed8' : '#c7d2fe'),
      borderRadius: 5,
      borderSkipped: false,
    }],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#ffffff',
        borderColor: '#e4e6ea',
        borderWidth: 1,
        titleColor: '#7c849a',
        bodyColor: '#0d1117',
        titleFont: { family: 'Inter', size: 11 },
        bodyFont: { family: 'Figtree', size: 14, weight: '700' },
        padding: 10,
        displayColors: false,
        callbacks: { label: (c) => ' $' + c.parsed.y.toLocaleString() },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { color: '#e4e6ea' },
        ticks: { color: '#7c849a', font: { family: 'Inter', size: 11 } },
      },
      y: {
        grid: { color: '#f1f3f6' },
        border: { display: false },
        ticks: {
          color: '#7c849a',
          font: { family: 'Inter', size: 11 },
          callback: (v) => '$' + (v / 1000).toFixed(1) + 'k',
        },
      },
    },
  }

  return (
    <div className="panel">
      <div className="panel-hd">
        <span className="panel-title">Ventas por hora</span>
        <span className="panel-chip">HOY</span>
      </div>
      <div className="chart-wrap">
        <Bar data={data} options={options} />
      </div>
    </div>
  )
}
