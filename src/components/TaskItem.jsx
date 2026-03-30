import { StatusBadge } from './StatusBadge';
import { formatDate } from '../utils/calculations';

export const TaskItem = ({ task, onStatusChange, onEdit, onDelete }) => {
  const statuses = ['To Do', 'Working On', 'Completed'];
  const currentIndex = statuses.indexOf(task.status);
  const nextStatus = statuses[(currentIndex + 1) % statuses.length];

  const handleQuickStatusChange = () => {
    onStatusChange(nextStatus);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors">
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 mb-1">{task.title}</h4>
          {task.description && (
            <p className="text-sm text-gray-600 mb-2">{task.description}</p>
          )}
          <div className="flex gap-3 items-center">
            <StatusBadge status={task.status} />
            {task.dueDate && (
              <span className="text-xs text-gray-500">Due: {formatDate(task.dueDate)}</span>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleQuickStatusChange}
            className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors font-medium"
            title="Click to cycle status"
          >
            → {nextStatus}
          </button>
          <button
            onClick={onEdit}
            className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
            title="Edit task"
          >
            Edit
          </button>
          <button
            onClick={onDelete}
            className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
            title="Delete task"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
