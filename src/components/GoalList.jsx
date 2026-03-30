import { GoalCard } from './GoalCard';

export const GoalList = ({ goals, onUpdateGoal, onAddTask, onUpdateTask, onDeleteTask, onDeleteGoal, onEditGoal }) => {
  if (goals.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🎯</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No Goals Yet</h2>
        <p className="text-gray-600 mb-6">Create your first goal to get started on achieving your dreams!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6">
      {goals.map(goal => (
        <GoalCard
          key={goal.id}
          goal={goal}
          onUpdate={onUpdateGoal}
          onAddTask={(taskData) => onAddTask(goal.id, taskData)}
          onUpdateTask={(taskId, updatedData) => onUpdateTask(goal.id, taskId, updatedData)}
          onDeleteTask={(taskId) => onDeleteTask(goal.id, taskId)}
          onDelete={() => onDeleteGoal(goal.id)}
          onEdit={() => onEditGoal(goal)}
        />
      ))}
    </div>
  );
};
