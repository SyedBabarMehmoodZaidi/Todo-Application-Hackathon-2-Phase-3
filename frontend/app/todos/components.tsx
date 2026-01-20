import { ReactNode } from 'react';

interface TodoCardProps {
  id: string;
  title: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed';
  createdAt: string;
  updatedAt: string;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const TodoCard = ({
  id,
  title,
  description,
  status,
  createdAt,
  updatedAt,
  onEdit,
  onDelete
}: TodoCardProps) => {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    in_progress: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
  };

  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-lg">{title}</h3>
          {description && <p className="text-gray-600 mt-1">{description}</p>}
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}>
          {status.replace('_', ' ')}
        </span>
      </div>

      <div className="mt-3 flex justify-between items-center">
        <div className="text-xs text-gray-500">
          Created: {new Date(createdAt).toLocaleDateString()}
        </div>

        <div className="flex space-x-2">
          {onEdit && (
            <button
              onClick={onEdit}
              className="text-blue-600 hover:text-blue-800 text-sm"
            >
              Edit
            </button>
          )}

          {onDelete && (
            <button
              onClick={onDelete}
              className="text-red-600 hover:text-red-800 text-sm"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface TodoLayoutProps {
  children: ReactNode;
}

export const TodoLayout = ({ children }: TodoLayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">Todo Management</h1>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  );
};