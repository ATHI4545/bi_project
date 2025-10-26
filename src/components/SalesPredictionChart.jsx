import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const SalesPredictionChart = ({ historicalData, predictedData }) => {
  // Combine last 30 days of historical + predictions
  const last30Days = historicalData.slice(-30);
  const allDates = [...last30Days.map(d => d.date), ...predictedData.map(d => d.date)];
  const historicalSales = [...last30Days.map(d => d.sales), ...new Array(predictedData.length).fill(null)];
  const predictedSales = [...new Array(last30Days.length).fill(null), ...predictedData.map(d => d.predictedSales)];
  
  // Add connection point
  historicalSales[last30Days.length] = last30Days[last30Days.length - 1].sales;
  predictedSales[last30Days.length - 1] = last30Days[last30Days.length - 1].sales;

  const data = {
    labels: allDates.map(date => {
      const d = new Date(date);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }),
    datasets: [
      {
        label: 'Historical Sales',
        data: historicalSales,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 3,
        tension: 0.4,
        fill: true,
        pointRadius: 0,
        pointHoverRadius: 6,
      },
      {
        label: 'Predicted Sales',
        data: predictedSales,
        borderColor: 'rgb(168, 85, 247)',
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
        borderWidth: 3,
        borderDash: [5, 5],
        tension: 0.4,
        fill: true,
        pointRadius: 0,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: '#e5e7eb',
          font: { size: 12, weight: 'bold' },
          usePointStyle: true,
          padding: 20,
        },
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              const value = context.parsed.y;
              if (value >= 10000000) {
                label += '₹' + (value / 10000000).toFixed(2) + ' Cr';
              } else if (value >= 100000) {
                label += '₹' + (value / 100000).toFixed(2) + ' L';
              } else {
                label += '₹' + value.toLocaleString('en-IN');
              }
            }
            return label;
          }
        }
      },
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
          drawBorder: false,
        },
        ticks: {
          color: '#9ca3af',
          maxRotation: 45,
          minRotation: 45,
        },
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
          drawBorder: false,
        },
        ticks: {
          color: '#9ca3af',
          callback: function(value) {
            if (value >= 10000000) {
              return '₹' + (value / 10000000).toFixed(1) + ' Cr';
            } else if (value >= 100000) {
              return '₹' + (value / 100000).toFixed(0) + ' L';
            }
            return '₹' + (value / 1000).toFixed(0) + 'k';
          },
        },
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false,
    },
  };

  return (
    <div className="chart-container">
      <h3 className="chart-title">Sales Trend & 30-Day Prediction</h3>
      <div style={{ height: '350px' }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default SalesPredictionChart;
