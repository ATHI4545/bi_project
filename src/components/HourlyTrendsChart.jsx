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

const HourlyTrendsChart = ({ hourlyData }) => {
  const data = {
    labels: hourlyData.map(item => item.hour),
    datasets: [
      {
        label: 'Hourly Sales',
        data: hourlyData.map(item => item.sales),
        borderColor: 'rgb(251, 146, 60)',
        backgroundColor: 'rgba(251, 146, 60, 0.2)',
        borderWidth: 3,
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 8,
        pointBackgroundColor: 'rgb(251, 146, 60)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: function(context) {
            const value = context.parsed.y;
            if (value >= 100000) {
              return 'Sales: ₹' + (value / 100000).toFixed(2) + ' L';
            }
            return 'Sales: ₹' + value.toLocaleString('en-IN');
          }
        }
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#9ca3af',
          font: { size: 10 },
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
            if (value >= 100000) {
              return '₹' + (value / 100000).toFixed(0) + ' L';
            }
            return '₹' + (value / 1000).toFixed(0) + 'k';
          },
        },
      },
    },
  };

  return (
    <div className="chart-container">
      <h3 className="chart-title">Hourly Sales Pattern</h3>
      <div style={{ height: '280px' }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default HourlyTrendsChart;
