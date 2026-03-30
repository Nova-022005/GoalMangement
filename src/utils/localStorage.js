// Save goals to localStorage
export const saveGoalsToStorage = (goals) => {
  try {
    localStorage.setItem('goals', JSON.stringify(goals));
  } catch (error) {
    console.error('Failed to save goals to localStorage:', error);
  }
};

// Load goals from localStorage
export const loadGoalsFromStorage = () => {
  try {
    const stored = localStorage.getItem('goals');
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load goals from localStorage:', error);
    return [];
  }
};

// Clear all data from localStorage
export const clearAllData = () => {
  try {
    localStorage.removeItem('goals');
  } catch (error) {
    console.error('Failed to clear goals from localStorage:', error);
  }
};
