import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const BranchComparisonChart = ({ branchData }) => {
  const data = {
    labels: branchData.map(item => item.branch),
    datasets: [
      {
        label: 'Sales (₹)',
        data: branchData.map(item => item.sales),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 2,
        borderRadius: 8,
      },
      {
        label: 'Transactions',
        data: branchData.map(item => item.transactions * 1500), // Scale for visibility
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 2,
        borderRadius: 8,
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
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label === 'Transactions') {
              return `${label}: ${(context.parsed.y / 1500).toLocaleString('en-IN')}`;
            }
            const value = context.parsed.y;
            if (value >= 10000000) {
              return `${label}: ₹${(value / 10000000).toFixed(2)} Cr`;
            } else if (value >= 100000) {
              return `${label}: ₹${(value / 100000).toFixed(2)} L`;
            }
            return `${label}: ₹${value.toLocaleString('en-IN')}`;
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
          font: { size: 11, weight: 'bold' },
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
              return '₹' + (value / 10000000).toFixed(0) + ' Cr';
            } else if (value >= 100000) {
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
      <h3 className="chart-title">🏪 District & Taluk Performance Comparison (Tamil Nadu)</h3>
      <div style={{ height: '280px' }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default BranchComparisonChart;
