import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  RadarController,
  RadialLinearScale,
  Filler,
} from 'chart.js';
import { Chart as ReactChart } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadarController,
  RadialLinearScale,
  Tooltip,
  Legend,
  Filler
);

function Chart({ type, labels, data }) {
  // Handle both array and object data formats
  const dataArray = Array.isArray(data) ? data : Object.values(data);

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Count',
        data: dataArray,
        backgroundColor:
          type === 'pie' || type === 'doughnut'
            ? [
                'rgba(75, 192, 192, 0.8)',
                'rgba(255, 159, 64, 0.8)',
                'rgba(255, 99, 132, 0.8)',
                'rgba(54, 162, 235, 0.8)',
                'rgba(153, 102, 255, 0.8)',
                'rgba(255, 206, 86, 0.8)',
                'rgba(201, 203, 207, 0.8)',
              ]
            : 'rgba(102, 126, 234, 0.6)',
        borderColor:
          type === 'pie' || type === 'doughnut'
            ? [
                'rgba(75, 192, 192, 1)',
                'rgba(255, 159, 64, 1)',
                'rgba(255, 99, 132, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(153, 102, 255, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(201, 203, 207, 1)',
              ]
            : 'rgba(102, 126, 234, 1)',
        borderWidth: 1,
        fill: type === 'radar',
        tension: type === 'line' ? 0.4 : undefined,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
    scales:
      type !== 'pie' && type !== 'doughnut' && type !== 'radar'
        ? {
            y: {
              beginAtZero: true,
            },
          }
        : undefined,
  };

  return (
    <div style={{ position: 'relative', height: '400px' }}>
      <ReactChart type={type} data={chartData} options={options} />
    </div>
  );
}

export default Chart;
