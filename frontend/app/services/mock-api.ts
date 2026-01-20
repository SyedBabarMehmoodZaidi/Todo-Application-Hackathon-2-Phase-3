// Mock API services for UI-first development
// These will be replaced with real API calls in the full implementation

// Types
interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface NavigationItem {
  name: string;
  href: string;
  isActive: boolean;
}

// Mock data generators
const generateId = (): string => {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

// Mock API functions
export const mockApi = {
  // Todo-related functions
  getTodos: (): Promise<TodoItem[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const todos: TodoItem[] = [
          {
            id: generateId(),
            text: 'Complete project proposal',
            completed: false,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
          {
            id: generateId(),
            text: 'Review team feedback',
            completed: true,
            createdAt: new Date(Date.now() - 86400000), // yesterday
            updatedAt: new Date(Date.now() - 86400000),
          },
          {
            id: generateId(),
            text: 'Prepare presentation slides',
            completed: false,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        ];
        resolve(todos);
      }, 300); // Simulate network delay
    });
  },

  createTodo: (text: string): Promise<TodoItem> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newTodo: TodoItem = {
          id: generateId(),
          text,
          completed: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        resolve(newTodo);
      }, 300);
    });
  },

  updateTodo: (id: string, updates: Partial<TodoItem>): Promise<TodoItem> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const updatedTodo: TodoItem = {
          id,
          text: updates.text || '',
          completed: updates.completed !== undefined ? updates.completed : false,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        resolve(updatedTodo);
      }, 300);
    });
  },

  deleteTodo: (id: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true); // Simulate successful deletion
      }, 300);
    });
  },

  toggleTodo: (id: string): Promise<TodoItem> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const toggledTodo: TodoItem = {
          id,
          text: 'Sample todo',
          completed: true, // Invert the completion status
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        resolve(toggledTodo);
      }, 300);
    });
  },

  // Navigation-related functions
  getNavigationItems: (): Promise<NavigationItem[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const navItems: NavigationItem[] = [
          { name: 'Home', href: '/', isActive: true },
          { name: 'Tasks', href: '/tasks', isActive: false },
          { name: 'About', href: '/about', isActive: false },
          { name: 'Login', href: '/login', isActive: false },
        ];
        resolve(navItems);
      }, 200);
    });
  },
};