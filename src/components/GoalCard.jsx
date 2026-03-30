import { useState } from 'react';
import { daysRemainingToDeadline, formatDate, calculateGoalProgress, isOverdue, isToday, isDeadlineSoon } from '../utils/calculations';
import { ProgressChart } from './ProgressChart';
import { TaskList } from './TaskList';
import { TaskForm } from './TaskForm';

export const GoalCard = ({ goal, onUpdate, onAddTask, onUpdateTask, onDeleteTask, onDelete, onEdit }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const progress = calculateGoalProgress(goal);
  const daysRemaining = daysRemainingToDeadline(goal.deadline);

  const getDeadlineColor = () => {
    if (isOverdue(goal.deadline)) return 'bg-red-50 border-red-300 text-red-700';
    if (isToday(goal.deadline)) return 'bg-orange-50 border-orange-300 text-orange-700';
    if (isDeadlineSoon(goal.deadline)) return 'bg-yellow-50 border-yellow-300 text-yellow-700';
    return 'bg-blue-50 border-blue-300 text-blue-700';
  };

  const getProgressColor = () => {
    if (progress === 0) return 'bg-gray-300';
    if (progress < 50) return 'bg-yellow-400';
    if (progress < 100) return 'bg-blue-400';
    return 'bg-green-500';
  };

  const handleTaskSubmit = (taskData) => {
    if (editingTask) {
      onUpdateTask(editingTask.id, taskData);
      setEditingTask(null);
    } else {
      onAddTask(taskData);
    }
    setShowTaskForm(false);
  };

  if (isExpanded) {
    return (
      <div className="bg-white rounded-lg border-2 border-blue-500 shadow-lg p-6">
        {/* Expanded Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{goal.title}</h2>
            {goal.description && (
              <p className="text-gray-600 mt-2">{goal.description}</p>
            )}
          </div>
          <button
            onClick={() => setIsExpanded(false)}
            className="text-gray-400 hover:text-gray-600 text-2xl"
            title="Collapse"
          >
            ✕
          </button>
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-4 gap-4 mb-6 pb-6 border-b border-gray-200">
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-xs text-gray-600">Status</p>
            <p className="font-semibold text-gray-900">{goal.status}</p>
          </div>
          <div className="bg-purple-50 p-3 rounded-lg">
            <p className="text-xs text-gray-600">Priority</p>
            <p className="font-semibold text-gray-900">{goal.priority}</p>
          </div>
          <div className={`p-3 rounded-lg border ${getDeadlineColor()}`}>
            <p className="text-xs font-medium">Deadline</p>
            <p className="font-semibold">
              {goal.deadline ? formatDate(goal.deadline) : 'No deadline'}
            </p>
            {daysRemaining !== null && (
              <p className="text-xs mt-1">
                {isOverdue(goal.deadline) ? 'Overdue' : daysRemaining === 0 ? 'Today' : `${daysRemaining} days left`}
              </p>
            )}
          </div>
          <div className="bg-green-50 p-3 rounded-lg">
            <p className="text-xs text-gray-600">Progress</p>
            <p className="font-semibold text-gray-900">{progress}%</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold text-gray-900">Overall Progress</h3>
            <span className="text-sm font-medium text-gray-600">
              {goal.tasks ? goal.tasks.filter(t => t.status === 'Completed').length : 0} / {goal.tasks?.length || 0} completed
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all duration-300 ${getProgressColor()}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Charts and Tasks Grid */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <ProgressChart goal={goal} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Task Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between p-3 bg-gray-50 rounded">
                <span className="text-gray-600">To Do:</span>
                <span className="font-semibold text-gray-900">{goal.tasks?.filter(t => t.status === 'To Do').length || 0}</span>
              </div>
              <div className="flex justify-between p-3 bg-yellow-50 rounded">
                <span className="text-gray-600">Working On:</span>
                <span className="font-semibold text-gray-900">{goal.tasks?.filter(t => t.status === 'Working On').length || 0}</span>
              </div>
              <div className="flex justify-between p-3 bg-green-50 rounded">
                <span className="text-gray-600">Completed:</span>
                <span className="font-semibold text-gray-900">{goal.tasks?.filter(t => t.status === 'Completed').length || 0}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tasks Section */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-900 text-lg">Tasks</h3>
            <button
              onClick={() => {
                setEditingTask(null);
                setShowTaskForm(true);
              }}
              className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              + Add Task
            </button>
          </div>

          <TaskList
            tasks={goal.tasks}
            onTaskStatusChange={(taskId, status) => onUpdateTask(taskId, { status })}
            onTaskEdit={(task) => {
              setEditingTask(task);
              setShowTaskForm(true);
            }}
            onTaskDelete={(taskId) => onDeleteTask(taskId)}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-6 border-t border-gray-200">
          <button
            onClick={() => onEdit()}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Edit Goal
          </button>
          <button
            onClick={() => onDelete()}
            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
          >
            Delete Goal
          </button>
        </div>

        {/* Task Form Modal */}
        <TaskForm
          isOpen={showTaskForm}
          onClose={() => {
            setShowTaskForm(false);
            setEditingTask(null);
          }}
          onSubmit={handleTaskSubmit}
          initialData={editingTask}
        />
      </div>
    );
  }

  // Collapsed view
  return (
    <div
      onClick={() => setIsExpanded(true)}
      className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer"
    >
      <h3 className="text-lg font-bold text-gray-900 mb-2">{goal.title}</h3>

      {goal.description && (
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{goal.description}</p>
      )}

      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-medium text-gray-700">
          {goal.priority} Priority
        </span>
        {goal.deadline && (
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDeadlineColor()}`}>
            {isOverdue(goal.deadline) ? '⚠️ Overdue' : isToday(goal.deadline) ? '📅 Today' : formatDate(goal.deadline)}
          </span>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-medium text-gray-600">Progress</span>
          <span className="text-xs font-semibold text-gray-900">{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${getProgressColor()}`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Tasks Summary */}
      <div className="text-xs text-gray-600">
        {goal.tasks?.length || 0} task{goal.tasks?.length !== 1 ? 's' : ''} • {goal.tasks?.filter(t => t.status === 'Completed').length || 0} completed
      </div>

      <div className="text-right text-blue-600 text-sm font-medium mt-3">
        Click to expand →
      </div>
    </div>
  );
};
