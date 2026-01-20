import { NextRequest } from 'next/server';
import { getMockTodos, setMockTodos } from '@/lib/tasks-store';

export async function GET(request: NextRequest, { params }: { params: { user_id: string, id: string } }) {
  try {
    const authToken = request.headers.get('authorization');

    if (!authToken) {
      return Response.json(
        { error: 'Unauthorized: No token provided' },
        { status: 401 }
      );
    }

    const { user_id: userId, id: taskId } = await params;

    const mockTodos = getMockTodos();
    const todo = mockTodos.find(t => t.id === taskId);

    if (!todo) {
      return Response.json(
        { error: 'Todo not found' },
        { status: 404 }
      );
    }

    const transformedTodo = {
      id: todo.id,
      title: todo.title,
      description: todo.description,
      completed: todo.completed,
      priority: todo.priority,
      due_date: todo.due_date,
      category: todo.category,
      created_at: todo.created_at,
      updated_at: todo.updated_at,
      user_id: todo.user_id,
    };
    return Response.json(transformedTodo);
  } catch (error) {
    return Response.json(
      { error: 'Failed to fetch todo' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: { params: { user_id: string, id: string } }) {
  try {
    const authToken = request.headers.get('authorization');
    if (!authToken) {
      return Response.json(
        { error: 'Unauthorized: No token provided' },
        { status: 401 }
      );
    }

    const { user_id: userId, id: taskId } = await params;
    const data = await request.json();

    const mockTodos = getMockTodos();
    const todoIndex = mockTodos.findIndex(todo => todo.id === taskId);
    if (todoIndex === -1) {
      return Response.json(
        { error: 'Todo not found' },
        { status: 404 }
      );
    }

    // Validate title if provided
    if (data.title && data.title.trim().length < 3) {
      return Response.json(
        { error: 'Title must be at least 3 characters' },
        { status: 400 }
      );
    }

    // Validate priority if provided
    const validPriorities: Array<'low' | 'medium' | 'high'> = ['low', 'medium', 'high'];
    const priority = data.priority && validPriorities.includes(data.priority) ? data.priority : mockTodos[todoIndex].priority;

    const updatedTodo = {
      id: taskId, // Ensure ID doesn't change
      title: data.title?.trim() || mockTodos[todoIndex].title,
      description: data.description?.trim() || mockTodos[todoIndex].description,
      completed: data.completed ?? mockTodos[todoIndex].completed,
      priority: data.priority && validPriorities.includes(data.priority) ? data.priority : mockTodos[todoIndex].priority,
      due_date: data.due_date || mockTodos[todoIndex].due_date,
      category: data.category?.trim() || mockTodos[todoIndex].category,
      created_at: mockTodos[todoIndex].created_at, // Preserve original creation date
      updated_at: new Date().toISOString(),
      user_id: mockTodos[todoIndex].user_id, // Preserve user ID
      status: data.completed ? 'completed' : 'pending', // For backward compatibility
    };

    const updatedTodos = [...mockTodos];
    updatedTodos[todoIndex] = updatedTodo;
    setMockTodos(updatedTodos);

    const transformedUpdatedTodo = {
      id: updatedTodo.id,
      title: updatedTodo.title,
      description: updatedTodo.description,
      completed: updatedTodo.completed,
      priority: updatedTodo.priority,
      due_date: updatedTodo.due_date,
      category: updatedTodo.category,
      created_at: updatedTodo.created_at,
      updated_at: updatedTodo.updated_at,
      user_id: updatedTodo.user_id,
    };
    return Response.json(transformedUpdatedTodo);
  } catch (error) {
    return Response.json(
      { error: 'Failed to update todo' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { user_id: string, id: string } }) {
  try {
    const authToken = request.headers.get('authorization');
    if (!authToken) {
      return Response.json(
        { error: 'Unauthorized: No token provided' },
        { status: 401 }
      );
    }

    const { user_id: userId, id: taskId } = await params;

    const mockTodos = getMockTodos();
    const initialLength = mockTodos.length;
    const updatedTodos = mockTodos.filter(todo => todo.id !== taskId);

    if (updatedTodos.length === initialLength) {
      return Response.json(
        { error: 'Todo not found' },
        { status: 404 }
      );
    }

    setMockTodos(updatedTodos);

    return new Response(null, { status: 204 });
  } catch (error) {
    return Response.json(
      { error: 'Failed to delete todo' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { user_id: string, id: string } }) {
  try {
    const authToken = request.headers.get('authorization');
    if (!authToken) {
      return Response.json(
        { error: 'Unauthorized: No token provided' },
        { status: 401 }
      );
    }

    const { user_id: userId, id: taskId } = await params;

    const mockTodos = getMockTodos();
    const todoIndex = mockTodos.findIndex(todo => todo.id === taskId);
    if (todoIndex === -1) {
      return Response.json(
        { error: 'Todo not found' },
        { status: 404 }
      );
    }

    // Toggle the completed status
    const currentCompleted = mockTodos[todoIndex].completed;
    const updatedTodo = {
      ...mockTodos[todoIndex],
      status: currentCompleted ? 'pending' : 'completed', // Update status for backward compatibility
      completed: !currentCompleted,
      updated_at: new Date().toISOString(),
    };

    const updatedTodos = [...mockTodos];
    updatedTodos[todoIndex] = updatedTodo;
    setMockTodos(updatedTodos);

    const transformedUpdatedTodo = {
      id: updatedTodo.id,
      title: updatedTodo.title,
      description: updatedTodo.description,
      completed: updatedTodo.completed,
      priority: updatedTodo.priority,
      due_date: updatedTodo.due_date,
      category: updatedTodo.category,
      created_at: updatedTodo.created_at,
      updated_at: updatedTodo.updated_at,
      user_id: updatedTodo.user_id,
    };
    return Response.json(transformedUpdatedTodo);
  } catch (error) {
    return Response.json(
      { error: 'Failed to update todo status' },
      { status: 500 }
    );
  }
}