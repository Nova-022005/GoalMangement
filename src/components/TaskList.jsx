import { TaskItem } from './TaskItem';

export const TaskList = ({ tasks = [], onTaskStatusChange, onTaskEdit, onTaskDelete }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="bg-gray-50 rounded-lg p-8 text-center">
        <p className="text-gray-600">No tasks yet. Create one to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onStatusChange={(status) => onTaskStatusChange(task.id, status)}
          onEdit={() => onTaskEdit(task)}
          onDelete={() => onTaskDelete(task.id)}
        />
      ))}
    </div>
  );
};
