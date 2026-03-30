import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const GoalContext = createContext();

export const GoalProvider = ({ children }) => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load goals from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('goals');
    if (stored) {
      try {
        setGoals(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to load goals from localStorage:', e);
      }
    }
    setLoading(false);
  }, []);

  // Save goals to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('goals', JSON.stringify(goals));
    }
  }, [goals, loading]);

  const addGoal = (goalData) => {
    const newGoal = {
      id: uuidv4(),
      ...goalData,
      createdDate: new Date().toISOString(),
      tasks: [],
      status: 'Active',
    };
    setGoals([...goals, newGoal]);
    return newGoal;
  };

  const updateGoal = (goalId, updatedData) => {
    setGoals(goals.map(goal =>
      goal.id === goalId ? { ...goal, ...updatedData } : goal
    ));
  };

  const deleteGoal = (goalId) => {
    setGoals(goals.filter(goal => goal.id !== goalId));
  };

  const addTask = (goalId, taskData) => {
    const newTask = {
      id: uuidv4(),
      goalId,
      ...taskData,
      createdDate: new Date().toISOString(),
      completedDate: null,
    };

    setGoals(goals.map(goal =>
      goal.id === goalId
        ? { ...goal, tasks: [...goal.tasks, newTask] }
        : goal
    ));
    return newTask;
  };

  const updateTask = (goalId, taskId, updatedData) => {
    setGoals(goals.map(goal =>
      goal.id === goalId
        ? {
            ...goal,
            tasks: goal.tasks.map(task =>
              task.id === taskId
                ? { ...task, ...updatedData }
                : task
            ),
          }
        : goal
    ));
  };

  const deleteTask = (goalId, taskId) => {
    setGoals(goals.map(goal =>
      goal.id === goalId
        ? { ...goal, tasks: goal.tasks.filter(task => task.id !== taskId) }
        : goal
    ));
  };

  return (
    <GoalContext.Provider
      value={{
        goals,
        loading,
        addGoal,
        updateGoal,
        deleteGoal,
        addTask,
        updateTask,
        deleteTask,
      }}
    >
      {children}
    </GoalContext.Provider>
  );
};
