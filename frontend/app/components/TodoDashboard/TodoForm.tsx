'use client';

import React, { useState } from 'react';
import { Input } from '../../ui/Input';
import { Button } from '../../ui/Button';
import useKeyboardNavigation from '../../hooks/useKeyboardNavigation';

interface TodoFormProps {
  onSubmit: (text: string) => void;
}

const TodoFormComponent = ({ onSubmit = () => {} }: TodoFormProps) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (inputValue.trim()) {
      onSubmit(inputValue);
      setInputValue('');
    }
  };

  // Keyboard shortcut for focusing on the input field
  useKeyboardNavigation({
    keys: ['/'],
    handler: (event) => {
      event.preventDefault();
      const inputElement = document.querySelector('input[type="text"]') as HTMLInputElement;
      if (inputElement) {
        inputElement.focus();
      }
    }
  });

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 w-full">
      <Input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setInputValue('');
          }
        }}
        placeholder="Add a new task... (Press '/' to focus)"
        className="flex-grow mb-2 sm:mb-0 min-h-[44px]"
        aria-label="Add a new task"
        autoFocus
      />
      <Button type="submit" className="w-full sm:w-auto min-h-[44px]">
        Add Task
      </Button>
    </form>
  );
};

const TodoForm = React.memo(TodoFormComponent);
TodoForm.displayName = 'TodoForm';

export { TodoForm };