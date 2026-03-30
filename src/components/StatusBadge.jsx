const statusStyles = {
  'To Do': 'bg-gray-100 text-gray-800 border border-gray-300',
  'Working On': 'bg-yellow-100 text-yellow-800 border border-yellow-300',
  'Completed': 'bg-green-100 text-green-800 border border-green-300',
};

const statusColors = {
  'To Do': '#gray',
  'Working On': '#yellow',
  'Completed': '#green',
};

export const StatusBadge = ({ status }) => {
  const style = statusStyles[status] || statusStyles['To Do'];

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium inline-block ${style}`}>
      {status}
    </span>
  );
};
