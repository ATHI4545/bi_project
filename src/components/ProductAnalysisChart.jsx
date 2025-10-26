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

const ProductAnalysisChart = ({ productData }) => {
  // Get top 10 products by sales
  const topProducts = [...productData]
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 10);

  const data = {
    labels: topProducts.map(item => item.product),
    datasets: [
      {
        label: 'Sales (₹)',
        data: topProducts.map(item => item.sales),
        backgroundColor: 'rgba(168, 85, 247, 0.8)',
        borderColor: 'rgb(168, 85, 247)',
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  const options = {
    indexAxis: 'y', // Horizontal bar chart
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
            const product = topProducts[context.dataIndex];
            const value = context.parsed.x;
            let label = '';
            if (value >= 10000000) {
              label = `Sales: ₹${(value / 10000000).toFixed(2)} Cr`;
            } else if (value >= 100000) {
              label = `Sales: ₹${(value / 100000).toFixed(2)} L`;
            } else {
              label = `Sales: ₹${value.toLocaleString('en-IN')}`;
            }
            return [
              label,
              `Units Sold: ${product.units.toLocaleString('en-IN')}`,
              `Growth: +${product.growth}%`,
              `Top District: ${product.topDistrict}`
            ];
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
      y: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#9ca3af',
          font: { size: 11 },
        },
      },
    },
  };

  return (
    <div className="chart-container">
      <h3 className="chart-title">🏆 Top 10 Products by Sales</h3>
      <div style={{ height: '400px' }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default ProductAnalysisChart;
