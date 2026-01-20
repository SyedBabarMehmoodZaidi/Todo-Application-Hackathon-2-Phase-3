'use client';

import React, { useState } from 'react';
import { TodoList } from './TodoList';
import { TodoForm } from './TodoForm';
import useKeyboardNavigation from '../../hooks/useKeyboardNavigation';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

const TodoDashboardComponent = () => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: '1', text: 'Learn Next.js', completed: false, createdAt: new Date() },
    { id: '2', text: 'Build a Todo app', completed: true, createdAt: new Date() },
    { id: '3', text: 'Deploy to production', completed: false, createdAt: new Date() }
  ]);

  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  // Keyboard navigation for filter controls
  useKeyboardNavigation({
    keys: ['1', '2', '3'],
    handler: (event) => {
      switch (event.key) {
        case '1':
          setFilter('all');
          break;
        case '2':
          setFilter('active');
          break;
        case '3':
          setFilter('completed');
          break;
      }
    }
  });

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      text,
      completed: false,
      createdAt: new Date()
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const filterButtons = [
    { key: 'all', label: 'All', hotkey: '1' },
    { key: 'active', label: 'Active', hotkey: '2' },
    { key: 'completed', label: 'Completed', hotkey: '3' },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-card border border-border rounded-lg shadow-sm p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-2xl font-bold text-foreground">Todo Dashboard</h2>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Todo filters">
            {filterButtons.map((btn) => (
              <button
                key={btn.key}
                onClick={() => setFilter(btn.key as any)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFilter(btn.key as any);
                  }
                }}
                className={`px-3 py-1 rounded-md text-sm min-w-[70px] transition-colors ${
                  filter === btn.key
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-accent'
                }`}
                role="tab"
                aria-selected={filter === btn.key}
                aria-controls={`panel-${btn.key}`}
                tabIndex={filter === btn.key ? 0 : -1}
              >
                <span className="flex items-center justify-between">
                  {btn.label}
                  <span className="ml-1 text-xs opacity-60">({btn.hotkey})</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <TodoForm onSubmit={addTodo} />

        <div className="mt-8" id={`panel-${filter}`} role="tabpanel" aria-labelledby={`tab-${filter}`}>
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        </div>
      </div>
    </div>
  );
};

const TodoDashboard = React.memo(TodoDashboardComponent);
TodoDashboard.displayName = 'TodoDashboard';

export default TodoDashboard;
export { TodoDashboard };