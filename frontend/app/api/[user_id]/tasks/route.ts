import { NextRequest } from 'next/server';
import { getMockTodos, setMockTodos } from '@/lib/tasks-store';

export async function GET(request: NextRequest, { params }: { params: { user_id: string } }) {
  try {
    const authToken = request.headers.get('authorization');

    if (!authToken) {
      return Response.json(
        { error: 'Unauthorized: No token provided' },
        { status: 401 }
      );
    }

    // Extract user ID from token (in a real app, you'd decode the JWT)
    // For now, we'll accept any user ID since this is mock
    const userId = (await params).user_id;

    // Return the mock todos for the user, using the new schema
    const mockTodos = getMockTodos();
    const transformedTodos = mockTodos.map(todo => ({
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
    }));
    return Response.json(transformedTodos);
  } catch (error) {
    return Response.json(
      { error: 'Failed to fetch todos' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest, { params }: { params: { user_id: string } }) {
  try {
    const authToken = request.headers.get('authorization');
    if (!authToken) {
      return Response.json(
        { error: 'Unauthorized: No token provided' },
        { status: 401 }
      );
    }

    const userId = (await params).user_id;
    const data = await request.json();

    // Validate required fields
    if (!data.title || data.title.trim().length < 3) {
      return Response.json(
        { error: 'Title is required and must be at least 3 characters' },
        { status: 400 }
      );
    }

    // Validate priority
    const validPriorities: Array<'low' | 'medium' | 'high'> = ['low', 'medium', 'high'];
    const priority = validPriorities.includes(data.priority) ? data.priority : 'medium';

    // Generate a more unique ID to prevent conflicts
    const generateUniqueId = () => {
      return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    };

    const newTodo = {
      id: generateUniqueId(),
      title: data.title.trim(),
      description: data.description?.trim() || '',
      status: data.completed ? 'completed' : 'pending', // For backward compatibility
      completed: data.completed ?? false,
      priority,
      due_date: data.due_date || undefined,
      category: data.category?.trim() || undefined,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      user_id: data.user_id || userId,
    };

    const mockTodos = getMockTodos();
    const updatedTodos = [...mockTodos, newTodo];
    setMockTodos(updatedTodos);

    return Response.json(newTodo, { status: 201 });
  } catch (error) {
    return Response.json(
      { error: 'Failed to create todo' },
      { status: 500 }
    );
  }
}