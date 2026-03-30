import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { getTaskBreakdown } from '../utils/calculations';

ChartJS.register(ArcElement, Tooltip, Legend);

export const ProgressChart = ({ goal }) => {
  const breakdown = getTaskBreakdown(goal);
  const hasData = goal.tasks && goal.tasks.length > 0;

  if (!hasData) {
    return (
      <div className="bg-gray-50 rounded-lg p-8 text-center">
        <p className="text-gray-600">No tasks yet. Add tasks to see progress.</p>
      </div>
    );
  }

  const data = {
    labels: ['To Do', 'Working On', 'Completed'],
    datasets: [
      {
        data: [breakdown['To Do'], breakdown['Working On'], breakdown['Completed']],
        backgroundColor: [
          '#e5e7eb', // gray for To Do
          '#fcd34d', // yellow for Working On
          '#86efac', // green for Completed
        ],
        borderColor: [
          '#d1d5db', // darker gray
          '#f59e0b', // darker yellow
          '#22c55e', // darker green
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return context.label + ': ' + context.parsed + ' task' + (context.parsed !== 1 ? 's' : '');
          },
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <h3 className="font-semibold text-gray-900 mb-4">Task Progress</h3>
      <div className="flex justify-center">
        <div style={{ width: '250px', height: '250px' }}>
          <Doughnut data={data} options={options} />
        </div>
      </div>
    </div>
  );
};
