'use client';

import React from 'react';
import { TodoItem } from './TodoItem';
import useFocusNavigation from '../../hooks/useFocusNavigation';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

interface TodoListProps {
  todos?: Todo[];
  onToggle?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const TodoListComponent = ({
  todos = [
    { id: '1', text: 'Learn Next.js', completed: false, createdAt: new Date() },
    { id: '2', text: 'Build a Todo app', completed: true, createdAt: new Date() },
    { id: '3', text: 'Deploy to production', completed: false, createdAt: new Date() }
  ],
  onToggle = () => {},
  onDelete = () => {}
}: TodoListProps) => {
  const { focusedIndex, containerRef, focusProps } = useFocusNavigation(todos.length);

  return (
    <div
      ref={containerRef}
      className="space-y-2"
      {...focusProps}
    >
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          index={index}
          isActive={focusedIndex === index}
        />
      ))}
    </div>
  );
};

const TodoList = React.memo(TodoListComponent);
TodoList.displayName = 'TodoList';

export { TodoList };