import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const CategoryChart = ({ categoryData }) => {
  const data = {
    labels: categoryData.map(item => item.category),
    datasets: [
      {
        label: 'Sales',
        data: categoryData.map(item => item.sales),
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(236, 72, 153, 0.8)',
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(16, 185, 129)',
          'rgb(251, 146, 60)',
          'rgb(168, 85, 247)',
          'rgb(236, 72, 153)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#e5e7eb',
          font: { size: 11 },
          padding: 15,
          usePointStyle: true,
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
            const label = context.label || '';
            const value = context.parsed;
            const percentage = categoryData[context.dataIndex].percentage;
            let formattedValue;
            if (value >= 10000000) {
              formattedValue = '₹' + (value / 10000000).toFixed(2) + ' Cr';
            } else if (value >= 100000) {
              formattedValue = '₹' + (value / 100000).toFixed(2) + ' L';
            } else {
              formattedValue = '₹' + value.toLocaleString('en-IN');
            }
            return `${label}: ${formattedValue} (${percentage}%)`;
          }
        }
      },
    },
  };

  return (
    <div className="chart-container">
      <h3 className="chart-title">Sales by Category</h3>
      <div style={{ height: '280px' }}>
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
};

export default CategoryChart;
