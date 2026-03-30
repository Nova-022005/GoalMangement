// Calculate goal progress percentage
export const calculateGoalProgress = (goal) => {
  if (!goal.tasks || goal.tasks.length === 0) {
    return 0;
  }

  const completedTasks = goal.tasks.filter(task => task.status === 'Completed').length;
  return Math.round((completedTasks / goal.tasks.length) * 100);
};

// Get task breakdown for chart
export const getTaskBreakdown = (goal) => {
  if (!goal.tasks) {
    return { 'To Do': 0, 'Working On': 0, 'Completed': 0 };
  }

  return {
    'To Do': goal.tasks.filter(t => t.status === 'To Do').length,
    'Working On': goal.tasks.filter(t => t.status === 'Working On').length,
    'Completed': goal.tasks.filter(t => t.status === 'Completed').length,
  };
};

// Calculate days remaining to deadline
export const daysRemainingToDeadline = (deadline) => {
  if (!deadline) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const deadlineDate = new Date(deadline);
  deadlineDate.setHours(0, 0, 0, 0);

  const timeDiff = deadlineDate - today;
  const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

  return daysDiff;
};

// Format date for display
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

// Check if deadline is overdue
export const isOverdue = (deadline) => {
  return daysRemainingToDeadline(deadline) < 0;
};

// Check if deadline is today
export const isToday = (deadline) => {
  return daysRemainingToDeadline(deadline) === 0;
};

// Check if deadline is soon (within 3 days)
export const isDeadlineSoon = (deadline) => {
  const days = daysRemainingToDeadline(deadline);
  return days > 0 && days <= 3;
};
