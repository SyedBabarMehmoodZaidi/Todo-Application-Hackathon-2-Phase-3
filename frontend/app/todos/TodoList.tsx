'use client';

import { useState, useEffect } from 'react';
import { authClient } from '@/lib/auth';

interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  due_date?: string;
  category?: string;
  created_at: string;
  updated_at: string;
  user_id: string;
}

const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [newTaskDueDate, setNewTaskDueDate] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('');
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // State for editing tasks
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<Omit<Todo, 'id' | 'created_at' | 'updated_at' | 'user_id'>>({
    title: '',
    description: '',
    completed: false,
    priority: 'medium',
    due_date: '',
    category: '',
  });

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const session = await authClient.getSession();
      if (!session) {
        throw new Error('User not authenticated');
      }

      // Use a mock user ID since we don't have actual user identification
      // In a real app, this would come from the decoded JWT token
      const userId = 'current_user'; // This is a placeholder for demonstration

      const response = await fetch(`/api/${userId}/tasks`, {
        headers: {
          'Authorization': `Bearer ${session.accessToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch todos: ${response.statusText}`);
      }

      const data = await response.json();
      setTodos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const newErrors: Record<string, string> = {};
    if (!newTaskTitle.trim()) {
      newErrors.title = 'Title is required';
    } else if (newTaskTitle.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      setIsAddingTask(true);
      const session = await authClient.getSession();
      if (!session) {
        throw new Error('User not authenticated');
      }

      const userId = 'current_user'; // Mock user ID

      const response = await fetch(`/api/${userId}/tasks`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${session.accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: newTaskTitle.trim(),
          description: newTaskDescription.trim(),
          completed: false,
          priority: newTaskPriority,
          due_date: newTaskDueDate || null,
          category: newTaskCategory.trim(),
          user_id: userId,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Failed to add task: ${response.statusText}`);
      }

      const newTodo = await response.json();
      // Ensure the new todo is added to the state
      setTodos(prevTodos => [newTodo, ...prevTodos]);

      // Reset form
      setNewTaskTitle('');
      setNewTaskDescription('');
      setNewTaskPriority('medium');
      setNewTaskDueDate('');
      setNewTaskCategory('');
      setErrors({});
    } catch (err) {
      console.error('Error adding task:', err);
      alert(err instanceof Error ? err.message : 'Failed to add task. Please try again.');
    } finally {
      setIsAddingTask(false);
    }
  };

  const toggleTaskStatus = async (taskId: string) => {
    try {
      const session = await authClient.getSession();
      if (!session) {
        throw new Error('User not authenticated');
      }

      const userId = 'current_user'; // Mock user ID

      const response = await fetch(`/api/${userId}/tasks/${taskId}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${session.accessToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to update task: ${response.statusText}`);
      }

      const updatedTodo = await response.json();

      // Update the task in the local state
      setTodos(todos.map(todo =>
        todo.id === taskId ? updatedTodo : todo
      ));
    } catch (err) {
      console.error('Error updating task:', err);
      alert('Failed to update task. Please try again.');
    }
  };

  const deleteTask = async (taskId: string) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      const session = await authClient.getSession();
      if (!session) {
        throw new Error('User not authenticated');
      }

      const userId = 'current_user'; // Mock user ID

      const response = await fetch(`/api/${userId}/tasks/${taskId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${session.accessToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Failed to delete task: ${response.statusText}`);
      }

      // Remove the task from the local state
      setTodos(todos.filter(todo => todo.id !== taskId));
    } catch (err) {
      console.error('Error deleting task:', err);
      alert('Failed to delete task. Please try again.');
    }
  };

  const startEditingTask = (todo: Todo) => {
    setEditingTaskId(todo.id);
    setEditingTask({
      title: todo.title,
      description: todo.description || '',
      completed: todo.completed,
      priority: todo.priority,
      due_date: todo.due_date || '',
      category: todo.category || '',
    });
  };

  const cancelEditingTask = () => {
    setEditingTaskId(null);
  };

  const saveEditedTask = async (taskId: string) => {
    if (!taskId) {
      console.error('Task ID is required to save edited task');
      alert('Task ID is missing. Cannot save changes.');
      return;
    }

    // Check if the task still exists in the local state before attempting to update
    const taskExists = todos.some(todo => todo.id === taskId);
    if (!taskExists) {
      console.error('Task no longer exists in the list. It may have been deleted.');
      alert('This task no longer exists. It may have been deleted by another action.');
      setEditingTaskId(null);
      return;
    }

    try {
      const session = await authClient.getSession();
      if (!session) {
        throw new Error('User not authenticated');
      }

      const userId = 'current_user'; // Mock user ID

      const response = await fetch(`/api/${userId}/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${session.accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: editingTask.title,
          description: editingTask.description,
          completed: editingTask.completed,
          priority: editingTask.priority,
          due_date: editingTask.due_date,
          category: editingTask.category,
          updated_at: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Failed to update task: ${response.statusText}`);
      }

      const updatedTodo = await response.json();

      // Update the task in the local state
      setTodos(todos.map(todo =>
        todo.id === taskId ? updatedTodo : todo
      ));

      setEditingTaskId(null);
    } catch (err) {
      console.error('Error updating task:', err);
      alert('Failed to update task. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-foreground">My Todos</h2>
        </div>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="border border-border rounded-lg p-4 bg-card shadow-sm animate-pulse">
              <div className="flex items-start space-x-3">
                <div className="mt-1 h-5 w-5 rounded bg-secondary"></div>
                <div className="flex-1 min-w-0">
                  <div className="h-4 bg-secondary rounded w-1/3 mb-2"></div>
                  <div className="h-3 bg-secondary rounded w-2/3"></div>
                  <div className="mt-2 flex items-center space-x-4">
                    <div className="h-5 bg-secondary rounded w-16"></div>
                    <div className="h-3 bg-secondary rounded w-24"></div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <div className="w-6 h-6 rounded-md bg-secondary"></div>
                  <div className="w-6 h-6 rounded-md bg-secondary"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-foreground">My Todos</h2>
        </div>
        <div className="bg-card border border-border rounded-lg p-6 text-center">
          <div className="mx-auto w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-error" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">Error Loading Tasks</h3>
          <p className="text-secondary-foreground mb-4">{error}</p>
          <button
            onClick={fetchTodos}
            className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-foreground">My Todos</h2>
      </div>

      {/* Add Task Form */}
      <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
        <form onSubmit={addTask} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="taskTitle" className="block text-sm font-medium text-foreground mb-1">
                Task Title *
              </label>
              <input
                id="taskTitle"
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="What needs to be done?"
                className={`w-full px-3 py-2 border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                  errors.title ? 'border-error' : 'border-border'
                }`}
                required
              />
              {errors.title && (
                <p className="mt-1 text-sm text-error">{errors.title}</p>
              )}
            </div>

            <div>
              <label htmlFor="taskPriority" className="block text-sm font-medium text-foreground mb-1">
                Priority
              </label>
              <select
                id="taskPriority"
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value as 'low' | 'medium' | 'high')}
                className="w-full px-3 py-2 border border-border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="taskDescription" className="block text-sm font-medium text-foreground mb-1">
              Description
            </label>
            <textarea
              id="taskDescription"
              value={newTaskDescription}
              onChange={(e) => setNewTaskDescription(e.target.value)}
              placeholder="Add details about this task..."
              rows={2}
              className="w-full px-3 py-2 border border-border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="taskDueDate" className="block text-sm font-medium text-foreground mb-1">
                Due Date (optional)
              </label>
              <input
                id="taskDueDate"
                type="date"
                value={newTaskDueDate}
                onChange={(e) => setNewTaskDueDate(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label htmlFor="taskCategory" className="block text-sm font-medium text-foreground mb-1">
                Category (optional)
              </label>
              <input
                id="taskCategory"
                type="text"
                value={newTaskCategory}
                onChange={(e) => setNewTaskCategory(e.target.value)}
                placeholder="e.g., Work, Personal, Shopping..."
                className="w-full px-3 py-2 border border-border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isAddingTask}
            className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAddingTask ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Adding...
              </>
            ) : (
              'Add Task'
            )}
          </button>
        </form>
      </div>

      {todos.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">No tasks yet</h3>
          <p className="text-secondary-foreground mb-4">Get started by creating your first todo!</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {todos.map((todo) => {
            if (editingTaskId === todo.id) {
              // Editing form
              return (
                <div
                  key={todo.id}
                  className="border border-border rounded-lg p-4 bg-card shadow-sm"
                >
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">
                        Title *
                      </label>
                      <input
                        type="text"
                        value={editingTask.title}
                        onChange={(e) => setEditingTask({...editingTask, title: e.target.value})}
                        className="w-full px-3 py-2 border border-border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">
                        Description
                      </label>
                      <textarea
                        value={editingTask.description}
                        onChange={(e) => setEditingTask({...editingTask, description: e.target.value})}
                        className="w-full px-3 py-2 border border-border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        rows={2}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">
                          Priority
                        </label>
                        <select
                          value={editingTask.priority}
                          onChange={(e) => setEditingTask({...editingTask, priority: e.target.value as 'low' | 'medium' | 'high'})}
                          className="w-full px-3 py-2 border border-border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">
                          Due Date (optional)
                        </label>
                        <input
                          type="date"
                          value={editingTask.due_date || ''}
                          onChange={(e) => setEditingTask({...editingTask, due_date: e.target.value})}
                          className="w-full px-3 py-2 border border-border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">
                        Category (optional)
                      </label>
                      <input
                        type="text"
                        value={editingTask.category || ''}
                        onChange={(e) => setEditingTask({...editingTask, category: e.target.value})}
                        placeholder="e.g., Work, Personal, Shopping..."
                        className="w-full px-3 py-2 border border-border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div className="flex justify-end space-x-2 pt-2">
                      <button
                        onClick={cancelEditingTask}
                        className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => saveEditedTask(editingTaskId!)}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              );
            } else {
              // Regular task display
              return (
                <div
                  key={todo.id}
                  className={`border border-border rounded-lg p-4 bg-card shadow-sm transition-all duration-200 hover:shadow-md hover:border-primary/50 ${
                    todo.completed ? 'opacity-70' : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTaskStatus(todo.id)}
                      className="mt-1 h-5 w-5 rounded border-input bg-card text-primary focus:ring-primary"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-semibold ${todo.completed ? 'line-through text-secondary-foreground' : 'text-foreground'}`}>
                        {todo.title}
                      </h3>
                      {todo.description && (
                        <p className={`mt-1 text-sm ${todo.completed ? 'line-through text-secondary-foreground' : 'text-secondary-foreground'}`}>
                          {todo.description}
                        </p>
                      )}

                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        {/* Priority badge */}
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          todo.priority === 'high' ? 'bg-red-100 text-red-800' :
                          todo.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          todo.priority === 'low' ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-800' // fallback for undefined
                        }`}>
                          {todo.priority ? todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1) : 'Unknown'}
                        </span>

                        {/* Category badge */}
                        {todo.category && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {todo.category}
                          </span>
                        )}

                        {/* Due date */}
                        {todo.due_date && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                            Due: {new Date(todo.due_date).toLocaleDateString()}
                          </span>
                        )}

                        {/* Updated date */}
                        <span className="text-xs text-secondary-foreground">
                          Updated: {new Date(todo.updated_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => toggleTaskStatus(todo.id)}
                        className="p-2 rounded-md hover:bg-accent text-foreground"
                        aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
                      >
                        {todo.completed ? (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                      <button
                        onClick={() => startEditingTask(todo)}
                        className="p-2 rounded-md hover:bg-accent text-foreground"
                        aria-label="Edit task"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => deleteTask(todo.id)}
                        className="p-2 rounded-md hover:bg-accent text-foreground"
                        aria-label="Delete task"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              );
            }
          })}
        </div>
      )}
    </div>
  );
};

export default TodoList;