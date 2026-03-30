import { useState } from 'react';
import { daysRemainingToDeadline, formatDate, calculateGoalProgress, isOverdue, isToday, isDeadlineSoon } from '../utils/calculations';
import { ProgressChart } from './ProgressChart';
import { TaskList } from './TaskList';
import { TaskForm } from './TaskForm';

const COLOR_OPTIONS = [
  { name: 'lightGreen', label: 'Light Green', bg: 'bg-green-100', darkBox: 'bg-green-300' },
  { name: 'lightOrange', label: 'Light Orange', bg: 'bg-orange-300', darkBox: 'bg-orange-400' },
  { name: 'lightBlue', label: 'Light Blue', bg: 'bg-blue-100', darkBox: 'bg-blue-200' },
  { name: 'lightYellow', label: 'Light Yellow', bg: 'bg-yellow-300', darkBox: 'bg-yellow-600' },
];

const getColorClasses = (color) => {
  const colorMap = {
    lightGreen: { bg: 'bg-green-100', darkBox: 'bg-green-200', border: 'border-green-300' },
    lightOrange: { bg: 'bg-orange-100', darkBox: 'bg-orange-200', border: 'border-orange-300' },
    lightBlue: { bg: 'bg-blue-100', darkBox: 'bg-blue-200', border: 'border-blue-300' },
    lightYellow: { bg: 'bg-yellow-100', darkBox: 'bg-yellow-200', border: 'border-yellow-300' },
  };
  return colorMap[color] || colorMap.lightBlue;
};

export const GoalCard = ({ goal, onUpdate, onAddTask, onUpdateTask, onDeleteTask, onDelete, onEdit }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const progress = calculateGoalProgress(goal);
  const daysRemaining = daysRemainingToDeadline(goal.deadline);
  const colorClasses = getColorClasses(goal.color);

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

  const handleColorChange = (newColor) => {
    onUpdate(goal.id, { ...goal, color: newColor });
  };

  if (isExpanded) {
    return (
      <div className="fixed inset-0 z-40 bg-black bg-opacity-50 flex items-center justify-center p-4">
        <div className={`${colorClasses.bg} rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border-2 ${colorClasses.border}`}>
          {/* Expanded Header with Title, Progress Bar, and Action Icons */}
          <div className="sticky top-0 bg-white bg-opacity-95 border-b-2 p-6 flex justify-between items-start gap-4">
            {/* Collapse/Close Button (Left Arrow) - LEFT SIDE */}
            <button
              onClick={() => setIsExpanded(false)}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              title="Collapse"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-900">{goal.title}</h2>
            </div>

            {/* Progress Bar on Right Side of Title */}
            <div className="flex items-center gap-4 min-w-max">
              <div className="w-40">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-medium text-gray-600">{progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${getProgressColor()}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Color Selector Icons */}
              <div className="flex gap-2">
                {COLOR_OPTIONS.map(color => (
                  <button
                    key={color.name}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleColorChange(color.name);
                    }}
                    className={`w-5 h-5 rounded-full border-2 transition-all ${
                      goal.color === color.name
                        ? 'border-gray-900 ring-2 ring-gray-400'
                        : 'border-gray-300 hover:border-gray-500'
                    }`}
                    style={{
                      backgroundColor: color.name === 'lightGreen' ? '#dcfce7' :
                                     color.name === 'lightOrange' ? '#fed7aa' :
                                     color.name === 'lightBlue' ? '#dbeafe' :
                                     '#fef3c7'
                    }}
                    title={color.label}
                  />
                ))}
              </div>

              {/* Edit Icon Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit();
                }}
                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Edit Goal"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>

              {/* Delete Icon Button (Trash Bin) */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete();
                }}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete Goal"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Description */}
            {goal.description && (
              <p className="text-gray-700 text-lg">{goal.description}</p>
            )}

            {/* Metadata */}
            <div className="grid grid-cols-4 gap-4 bg-white p-4 rounded-lg border border-gray-200">
              <div className={`${colorClasses.darkBox} p-3 rounded-lg`}>
                <p className="text-xs text-gray-600">Status</p>
                <p className="font-semibold text-gray-900">{goal.status}</p>
              </div>
              <div className={`${colorClasses.darkBox} p-3 rounded-lg`}>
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
              <div className={`${colorClasses.darkBox} p-3 rounded-lg`}>
                <p className="text-xs text-gray-600">Tasks</p>
                <p className="font-semibold text-gray-900">
                  {goal.tasks?.filter(t => t.status === 'Completed').length || 0} / {goal.tasks?.length || 0}
                </p>
              </div>
            </div>

            {/* Tasks Section - ABOVE Task Summary */}
            <div className="bg-white p-4 rounded-lg border border-gray-200">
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

            {/* Charts and Task Summary Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <ProgressChart goal={goal} />
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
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
      </div>
    );
  }

  // Collapsed view - 5:4 aspect ratio with color and color picker
  return (
    <div
      className={`${colorClasses.bg} rounded-lg border-2 ${colorClasses.border} p-6 hover:shadow-lg hover:border-gray-400 transition-all cursor-pointer`}
      style={{ aspectRatio: '5 / 4' }}
      onClick={() => setIsExpanded(true)}
    >
      {/* Header with Title */}
      <div className="flex justify-between items-start gap-3 mb-3">
        <h3 className="text-lg font-bold text-gray-900 flex-1">{goal.title}</h3>
      </div>

      {goal.description && (
        <p className="text-sm text-gray-700 mb-3 line-clamp-2">{goal.description}</p>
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
    </div>
  );
};
