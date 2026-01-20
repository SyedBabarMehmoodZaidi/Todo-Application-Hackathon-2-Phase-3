'use client';

import { useState, useEffect } from 'react';
import { authClient } from '@/lib/auth';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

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

export default function TodosPage() {
  const [user, setUser] = useState<{ name?: string; email?: string; username?: string } | null>(null);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const router = useRouter();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const session = await authClient.getSession();
        if (!session) {
          router.push('/login');
          return;
        }

        // Use the user data from the session
        setUser(session.user || { username: 'User', name: 'User', email: 'user@example.com' });
      } catch (error) {
        console.error('Error fetching user data:', error);
        // Fallback to a generic user
        setUser({ username: 'User', name: 'User', email: 'user@example.com' });
        router.push('/login');
      }
    };

    const fetchTodos = async () => {
      try {
        const session = await authClient.getSession();
        if (!session) {
          router.push('/login');
          return;
        }

        // Use a mock user ID since we don't have actual user identification
        const userId = 'current_user';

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
        console.error('Error fetching todos:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
    fetchTodos();
  }, [router]);

  const filteredTodos = todos.filter(todo => {
    const matchesFilter = filter === 'all' ||
                         (filter === 'active' && !todo.completed) ||
                         (filter === 'completed' && todo.completed);

    const matchesSearch = todo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (todo.description && todo.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
                         (todo.category && todo.category.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    pending: todos.filter(t => !t.completed).length,
  };

  const handleLogout = async () => {
    try {
      await authClient.signOut();
      router.push('/login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      const session = await authClient.getSession();
      if (!session) {
        router.push('/login');
        return;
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

      // Update the local state to remove the deleted task
      setTodos(prevTodos => prevTodos.filter(todo => todo.id !== taskId));
    } catch (err) {
      console.error('Error deleting task:', err);
      alert(err instanceof Error ? err.message : 'Failed to delete task. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-gray-900 border-b border-gray-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left side - Logo and Navigation */}
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden mr-2 p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-cyan-500"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <Link href="/todos" className="flex-shrink-0 flex items-center">
                <span className="text-xl font-bold text-white">TodoApp</span>
              </Link>

              <nav className="hidden md:ml-6 md:flex md:space-x-8">
                <Link
                  href="/todos"
                  className="text-gray-300 hover:text-cyan-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Dashboard
                </Link>
                <Link
                  href="/todos"
                  className="text-gray-300 hover:text-cyan-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  My Tasks
                </Link>
                <Link
                  href="/ai"
                  className="text-gray-300 hover:text-cyan-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  AI Assistant
                </Link>
              </nav>
            </div>

            {/* Right side - User menu */}
            <div className="flex items-center">
              <div className="ml-3 relative">
                <div className="flex items-center space-x-3">
                  <span className="hidden md:block text-sm font-medium text-gray-300">
                    {user?.username || user?.name || user?.email || 'User'}
                  </span>
                  <div className="relative">
                    <button className="flex text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500">
                      <span className="sr-only">Open user menu</span>
                      <div className="h-8 w-8 rounded-full bg-cyan-500 flex items-center justify-center text-white font-semibold">
                        {user?.username?.charAt(0)?.toUpperCase() || user?.name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || 'U'}
                      </div>
                    </button>

                    {/* Dropdown menu */}
                    <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none z-20">
                      <Link
                        href="/profile"
                        className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white"
                      >
                        Profile
                      </Link>
                      <Link
                        href="/settings"
                        className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white"
                      >
                        Settings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white"
                      >
                        Sign out
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar - Desktop */}
        <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-20 w-64 bg-gray-900 border-r border-gray-800 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:inset-0`}>
          <div className="flex flex-col h-full pt-5 pb-4 overflow-y-auto">
            <nav className="mt-5 flex-1 px-2 space-y-1">
              <Link
                href="/todos"
                className="bg-gray-800 text-cyan-500 group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors"
              >
                <svg className="mr-3 h-6 w-6 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Dashboard
              </Link>
              <Link
                href="#"
                className="text-gray-300 hover:bg-gray-800 hover:text-cyan-400 group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors"
              >
                <svg className="mr-3 h-6 w-6 text-gray-400 group-hover:text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                All Tasks
              </Link>
              <Link
                href="#"
                className="text-gray-300 hover:bg-gray-800 hover:text-cyan-400 group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors"
              >
                <svg className="mr-3 h-6 w-6 text-gray-400 group-hover:text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Today
              </Link>
              <Link
                href="#"
                className="text-gray-300 hover:bg-gray-800 hover:text-cyan-400 group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors"
              >
                <svg className="mr-3 h-6 w-6 text-gray-400 group-hover:text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Upcoming
              </Link>
              <Link
                href="#"
                className="text-gray-300 hover:bg-gray-800 hover:text-cyan-400 group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors"
              >
                <svg className="mr-3 h-6 w-6 text-gray-400 group-hover:text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Completed
              </Link>
            </nav>
          </div>
        </aside>

        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-10 bg-black bg-opacity-50 md:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-white">
                Welcome back, {user?.username || user?.name || 'User'}!
              </h1>
              <p className="mt-2 text-gray-300">
                Stay organized and boost your productivity with your personalized task dashboard.
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
                <div className="flex items-center">
                  <div className="rounded-full bg-cyan-500/10 p-3">
                    <svg className="h-6 w-6 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-400">Total Tasks</p>
                    <p className="text-2xl font-semibold text-white">{stats.total}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
                <div className="flex items-center">
                  <div className="rounded-full bg-green-500/10 p-3">
                    <svg className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-400">Completed</p>
                    <p className="text-2xl font-semibold text-white">{stats.completed}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
                <div className="flex items-center">
                  <div className="rounded-full bg-yellow-500/10 p-3">
                    <svg className="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-400">Pending</p>
                    <p className="text-2xl font-semibold text-white">{stats.pending}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Add Task CTA and Controls */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <Link
                href="/todos/new"
                className="inline-flex items-center px-4 py-2 bg-cyan-500 text-white rounded-md hover:bg-cyan-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
              >
                <svg className="-ml-1 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add New Task
              </Link>

              <div className="flex flex-col sm:flex-row gap-3">
                {/* Filter Controls */}
                <div className="flex rounded-md bg-gray-800 p-1">
                  {(['all', 'active', 'completed'] as const).map((item) => (
                    <button
                      key={item}
                      onClick={() => setFilter(item)}
                      className={`flex-1 px-3 py-1 text-sm font-medium rounded-md ${
                        filter === item
                          ? 'bg-cyan-500 text-white'
                          : 'text-gray-300 hover:text-white hover:bg-gray-700'
                      }`}
                    >
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </button>
                  ))}
                </div>

                {/* Search */}
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-gray-700 rounded-md leading-5 bg-gray-800 placeholder-gray-400 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
                    placeholder="Search tasks..."
                  />
                </div>
              </div>
            </div>

            {/* Task List Section */}
            <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
              <div className="px-4 py-5 sm:px-6 border-b border-gray-700">
                <h3 className="text-lg font-medium text-white">Your Tasks</h3>
                <p className="mt-1 text-sm text-gray-400">
                  {filteredTodos.length} {filteredTodos.length === 1 ? 'task' : 'tasks'} found
                </p>
              </div>

              {loading ? (
                <div className="p-8 text-center">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-500"></div>
                  <p className="mt-2 text-gray-300">Loading your tasks...</p>
                </div>
              ) : filteredTodos.length === 0 ? (
                <div className="p-8 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-white">No tasks</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    {searchQuery ? 'No tasks match your search.' : filter === 'completed' ? 'No completed tasks yet.' : filter === 'active' ? 'No active tasks yet.' : 'Get started by creating a new task.'}
                  </p>
                  <div className="mt-6">
                    <Link
                      href="/todos/new"
                      className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-cyan-500 hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
                    >
                      <svg className="-ml-1 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Create new task
                    </Link>
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-gray-700">
                  {filteredTodos.map((todo) => (
                    <li key={todo.id} className="px-4 py-4 sm:px-6 hover:bg-gray-750 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => {}}
                            className="h-4 w-4 text-cyan-500 focus:ring-cyan-500 border-gray-600 rounded bg-gray-700"
                          />
                          <div className="ml-4">
                            <p className={`text-sm font-medium ${todo.completed ? 'text-gray-400 line-through' : 'text-white'}`}>
                              {todo.title}
                            </p>
                            {todo.description && (
                              <p className={`text-sm ${todo.completed ? 'text-gray-500' : 'text-gray-300'}`}>
                                {todo.description}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          {/* Priority Badge */}
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            todo.priority === 'high' ? 'bg-red-100 text-red-800' :
                            todo.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {todo.priority}
                          </span>

                          {/* Due Date */}
                          {todo.due_date && (
                            <span className="text-xs text-gray-400">
                              {new Date(todo.due_date).toLocaleDateString()}
                            </span>
                          )}

                          {/* Actions */}
                          <button
                            onClick={() => {
                              if (confirm('Are you sure you want to delete this task?')) {
                                handleDeleteTask(todo.id);
                              }
                            }}
                            className="text-red-400 hover:text-red-300 ml-2"
                          >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                          <Link
                            href={`/todos/edit/${todo.id}`}
                            className="text-cyan-400 hover:text-cyan-300 ml-2"
                          >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </Link>
                        </div>
                      </div>

                      {/* Additional Info */}
                      <div className="mt-2 flex items-center text-xs text-gray-400">
                        {todo.category && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-700 text-gray-300 mr-2">
                            {todo.category}
                          </span>
                        )}
                        <span>Updated: {new Date(todo.updated_at).toLocaleDateString()}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex justify-center md:justify-start">
              <span className="text-lg font-bold text-white">TodoApp</span>
            </div>
            <div className="mt-4 md:mt-0 md:order-1">
              <p className="text-center text-sm text-gray-500">
                &copy; {new Date().getFullYear()} TodoApp. All rights reserved.
              </p>
            </div>
            <div className="mt-4 flex justify-center space-x-6 md:mt-0 md:order-2">
              <Link href="/privacy" className="text-gray-400 hover:text-gray-300 text-sm">
                Privacy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-gray-300 text-sm">
                Terms
              </Link>
              <Link href="/support" className="text-gray-400 hover:text-gray-300 text-sm">
                Support
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}