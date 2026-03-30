export const Header = ({ onAddGoal }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Goal Management</h1>
          <p className="text-sm text-gray-600 mt-1">Track and manage your goals with ease</p>
        </div>
        <button
          onClick={onAddGoal}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          + Add New Goal
        </button>
      </div>
    </header>
  );
};
