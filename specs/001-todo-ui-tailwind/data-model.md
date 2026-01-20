# Data Model: Professional Todo Web Application UI

**Feature**: 001-todo-ui-tailwind
**Created**: 2026-01-17

## UI Components

### Header Component
- **Props**:
  - logoText: string (default: "Todo App")
  - navLinks: Array<{name: string, href: string}>
- **States**: activeNavIndex: number
- **Events**: onNavClick: (index: number) => void

### Hero Section Component
- **Props**:
  - headline: string (default: "Manage Your Tasks Efficiently")
  - subtitle: string (default: "A professional Todo application to boost your productivity")
  - ctaText: string (default: "Get Started")
- **Events**: onCtaClick: () => void

### Features Section Component
- **Props**:
  - features: Array<{title: string, description: string, icon: React.ReactNode}>
- **States**: hoverIndex: number | null

### Todo Dashboard Component
- **Props**:
  - todos: Array<TodoItem>
- **States**:
  - filter: "all" | "active" | "completed"
  - newTodoText: string

### Todo List Component
- **Props**:
  - todos: Array<TodoItem>
  - onToggle: (id: string) => void
  - onDelete: (id: string) => void
- **States**: hoveredTodoId: string | null

### Todo Item Component
- **Props**:
  - todo: TodoItem
  - onToggle: (id: string) => void
  - onDelete: (id: string) => void
- **States**: isEditing: boolean, editValue: string

### Todo Form Component
- **Props**:
  - onSubmit: (text: string) => void
- **States**: inputValue: string

### Footer Component
- **Props**:
  - copyrightText: string (default: "© 2026 Todo App. All rights reserved.")
  - links: Array<{name: string, href: string}>

## Data Structures

### TodoItem
- id: string (UUID)
- text: string
- completed: boolean
- createdAt: Date
- updatedAt: Date

### NavigationItem
- name: string
- href: string
- isActive: boolean

## Component Relationships

```
Header ──► NavigationItem
HeroSection
FeaturesSection ──► FeatureItem
TodoDashboard ──► TodoList ──► TodoItem
TodoDashboard ──► TodoForm
Footer ──► NavigationItem
```

## UI States

### Global States
- currentPage: "home" | "dashboard" | "about"
- isLoading: boolean
- currentUser: User | null

### Dashboard States
- activeFilter: "all" | "active" | "completed"
- editingTodoId: string | null
- showCompleted: boolean

## UI Validation Rules

### Input Validation
- Todo text must be 1-200 characters
- Email format validation for login/signup forms
- Required field validation

### Visual Feedback
- Loading states for async operations
- Error states for invalid inputs
- Success states for completed actions