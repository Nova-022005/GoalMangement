import { GoalCard } from './GoalCard';

export const GoalList = ({ goals, onUpdateGoal, onAddTask, onUpdateTask, onDeleteTask, onDeleteGoal, onEditGoal }) => {
  if (goals.length === 0) {
    return (
      <div className="grid grid-cols-4 gap-6">
        <div
          className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-6 flex flex-col items-center justify-center hover:border-blue-300 hover:shadow-lg transition-all"
          style={{ aspectRatio: '5 / 4' }}
        >
          <div className="text-4xl mb-4">🎯</div>
          <h2 className="text-lg font-bold text-gray-900 mb-2">No Goals Yet</h2>
          <p className="text-gray-600 text-xs text-center">
            Create your first goal to get started!
          </p>
          <p className="text-gray-500 text-xs mt-4">
            Click "+ Add New Goal"
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-6">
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
