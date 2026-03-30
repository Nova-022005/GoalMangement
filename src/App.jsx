import { useState } from 'react';
import { useGoals } from './hooks/useGoals';
import { Header } from './components/Header';
import { GoalList } from './components/GoalList';
import { GoalForm } from './components/GoalForm';
import { ConfirmModal } from './components/ConfirmModal';
import './App.css';

function App() {
  const { goals, addGoal, updateGoal, deleteGoal, addTask, updateTask, deleteTask } = useGoals();

  const [showGoalForm, setShowGoalForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleGoalSubmit = (goalData) => {
    if (editingGoal) {
      updateGoal(editingGoal.id, goalData);
      setEditingGoal(null);
    } else {
      addGoal(goalData);
    }
    setShowGoalForm(false);
  };

  const handleDeleteGoal = (goalId) => {
    setDeleteConfirm({
      type: 'goal',
      id: goalId,
    });
  };

  const handleConfirmDelete = () => {
    if (deleteConfirm.type === 'goal') {
      deleteGoal(deleteConfirm.id);
    }
    setDeleteConfirm(null);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header onAddGoal={() => {
        setEditingGoal(null);
        setShowGoalForm(true);
      }} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-8 py-8">
        <GoalList
          goals={goals}
          onUpdateGoal={updateGoal}
          onAddTask={addTask}
          onUpdateTask={updateTask}
          onDeleteTask={deleteTask}
          onDeleteGoal={handleDeleteGoal}
          onEditGoal={(goal) => {
            setEditingGoal(goal);
            setShowGoalForm(true);
          }}
        />
      </main>

      {/* Modals */}
      <GoalForm
        isOpen={showGoalForm}
        onClose={() => {
          setShowGoalForm(false);
          setEditingGoal(null);
        }}
        onSubmit={handleGoalSubmit}
        initialData={editingGoal}
      />

      <ConfirmModal
        isOpen={!!deleteConfirm}
        title="Delete Goal?"
        message={`Are you sure you want to delete this goal and all its tasks? This action cannot be undone.`}
        confirmText="Delete"
        isDestructive={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteConfirm(null)}
      />
    </div>
  );
}

export default App;
