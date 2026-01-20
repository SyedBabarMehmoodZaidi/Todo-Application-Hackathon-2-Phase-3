'use client';

import React from 'react';
import { Button } from '../../ui/Button';
import useKeyboardNavigation from '../../hooks/useKeyboardNavigation';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  index?: number;
  isActive?: boolean;
}

const TodoItemComponent = ({ todo, onToggle, onDelete, index, isActive }: TodoItemProps) => {
  // Keyboard navigation for this item
  useKeyboardNavigation({
    keys: ['Enter', ' '],
    handler: () => onToggle(todo.id),
    condition: isActive || typeof isActive === 'undefined' // If no active state provided, always allow
  });

  return (
    <div
      className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-lg border ${
        todo.completed
          ? 'bg-success/10 border-success/20'
          : 'bg-card border-border'
      } ${isActive ? 'ring-2 ring-ring' : ''} transition-all duration-200 hover:shadow-sm`}
      role="listitem"
      tabIndex={isActive ? 0 : -1}
      aria-selected={isActive}
    >
      <div className="flex items-start space-x-3 flex-grow">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onToggle(todo.id);
            }
          }}
          className="h-5 w-5 mt-0.5 rounded border-input bg-card text-primary focus:ring-primary cursor-pointer min-h-[20px] min-w-[20px]"
          aria-label={todo.completed ? `Mark "${todo.text}" as incomplete` : `Mark "${todo.text}" as complete`}
        />
        <span
          className={`${
            todo.completed
              ? 'line-through text-secondary-foreground'
              : 'text-foreground'
          }`}
        >
          {todo.text}
        </span>
      </div>
      <div className="flex space-x-2 w-full sm:w-auto justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onToggle(todo.id)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onToggle(todo.id);
            }
          }}
          className="w-full sm:w-auto min-h-[44px] min-w-[80px]"
          aria-label={todo.completed ? `Mark "${todo.text}" as incomplete` : `Mark "${todo.text}" as complete`}
        >
          {todo.completed ? 'Undo' : 'Complete'}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onDelete(todo.id)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onDelete(todo.id);
            }
          }}
          className="w-full sm:w-auto text-error hover:text-error/80 min-h-[44px] min-w-[80px]"
          aria-label={`Delete "${todo.text}"`}
        >
          Delete
        </Button>
      </div>
    </div>
  );
};

const TodoItem = React.memo(TodoItemComponent);
TodoItem.displayName = 'TodoItem';

export { TodoItem };