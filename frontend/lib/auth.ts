/**
 * Authentication client for handling user authentication
 * Provides methods for sign up, sign in, sign out, and session management
 */

interface SignUpData {
  email: string;
  password: string;
  username: string;
  first_name?: string;
  last_name?: string;
}

interface SignInData {
  email: string;
  password: string;
}

interface BackendLoginResponse {
  access_token: string;
  token_type: string;
  user_id: string;
  username: string;
}

interface Session {
  accessToken: string;
  refreshToken: string;
  userId: string;
  username: string;
  isExpired: boolean;
}

class AuthClient {
  private apiUrl: string;
  private sessionKey: string = 'auth-session';
  private refreshTimeout: NodeJS.Timeout | null = null;

  constructor() {
    // Use the NEXT_PUBLIC_BASE_URL environment variable if available, otherwise default to localhost:8000
    // We use the direct endpoints defined in main.py (e.g., /auth/login) rather than the router endpoints
    this.apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
  }

  /**
   * Signs up a new user
   */
  async signUp(data: SignUpData): Promise<{ success: boolean; message?: string }> {
    try {
      const response = await fetch(`${this.apiUrl}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
          username: data.username,
          first_name: data.first_name || data.username,
          last_name: data.last_name || ''
        }),
      });

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Registration service not found. Please make sure the backend server is running on http://localhost:8000');
        }

        const errorData = await response.json().catch(() => ({ message: 'Signup failed' }));
        throw new Error(errorData.detail || errorData.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();

      // Create session from the response
      const session: Session = {
        accessToken: result.access_token,
        refreshToken: '', // Backend doesn't provide refresh token, so we'll leave it empty
        userId: result.user_id,
        username: result.username,
        isExpired: false
      };

      // Store the session if signup is successful
      this.storeSession(session);

      return { success: true };
    } catch (error) {
      console.error('Signup error:', error);

      // Handle network errors (server not reachable)
      if (error instanceof TypeError) {
        if (error.message.includes('fetch') || error.message.includes('network')) {
          return {
            success: false,
            message: 'Network error: Please make sure the backend server is running on http://localhost:8000'
          };
        }
      }

      // Handle the specific "Not Found" error
      if (error instanceof Error && error.message.includes('Not found')) {
        return {
          success: false,
          message: 'Registration service not found. Please make sure the backend server is running on http://localhost:8000'
        };
      }

      return {
        success: false,
        message: error instanceof Error ? error.message : 'Signup failed'
      };
    }
  }

  /**
   * Signs in an existing user
   */
  async signIn(data: SignInData): Promise<{ success: boolean; message?: string }> {
    try {
      // For login, we need to send form data differently (using FormData for OAuth2PasswordRequestForm)
      // The backend expects the 'username' field, which should match the username the user registered with
      const formData = new FormData();
      // Send the email as username (backend will look up by username field)
      // This assumes that users login with their username, not email
      formData.append('username', data.email);
      formData.append('password', data.password);

      const response = await fetch(`${this.apiUrl}/auth/login`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        // Handle different HTTP status codes appropriately
        if (response.status === 404) {
          throw new Error('Authentication service not found. Please make sure the backend server is running on http://localhost:8000');
        }

        // Try to get detailed error message
        let errorMessage = 'Signin failed';
        try {
          const errorData = await response.json();
          errorMessage = errorData.detail || errorData.message || `HTTP ${response.status}: ${response.statusText}`;
        } catch (parseError) {
          // If we can't parse the error response, use the status text
          errorMessage = `${response.status}: ${response.statusText}`;
        }

        throw new Error(errorMessage);
      }

      const result: BackendLoginResponse = await response.json();

      // Create session from the response
      const session: Session = {
        accessToken: result.access_token,
        refreshToken: '', // Backend doesn't provide refresh token
        userId: result.user_id,
        username: result.username,
        isExpired: false
      };

      // Store the session if signin is successful
      this.storeSession(session);

      return { success: true };
    } catch (error) {
      console.error('Signin error:', error);
      // Provide more specific error message to help with debugging

      // Handle network errors (server not reachable)
      if (error instanceof TypeError) {
        if (error.message.includes('fetch') || error.message.includes('network')) {
          return {
            success: false,
            message: 'Network error: Please make sure the backend server is running on http://localhost:8000'
          };
        }
      }

      // Handle the specific "Not Found" error
      if (error instanceof Error && error.message.includes('Not found')) {
        return {
          success: false,
          message: 'Authentication service not found. Please make sure the backend server is running on http://localhost:8000'
        };
      }

      // Return the original error message for other cases
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Signin failed'
      };
    }
  }

  /**
   * Signs out the current user
   */
  async signOut(): Promise<void> {
    try {
      // Clear stored session
      localStorage.removeItem(this.sessionKey);

      // Clear any refresh timeouts
      if (this.refreshTimeout) {
        clearTimeout(this.refreshTimeout);
        this.refreshTimeout = null;
      }
    } catch (error) {
      console.error('Signout error:', error);
      // Still clear the local session even if there's an error
      localStorage.removeItem(this.sessionKey);
      if (this.refreshTimeout) {
        clearTimeout(this.refreshTimeout);
        this.refreshTimeout = null;
      }
    }
  }

  /**
   * Gets the current session
   */
  async getSession(): Promise<Session | null> {
    try {
      const session = this.getStoredSession();

      if (!session) {
        return null;
      }

      // Check if session is expired
      if (session.isExpired) {
        // Note: The backend doesn't seem to have a refresh endpoint, so we return null
        return null;
      }

      return session;
    } catch (error) {
      console.error('Get session error:', error);
      return null;
    }
  }

  /**
   * Refreshes the current session
   */
  async refreshSession(): Promise<Session | null> {
    try {
      const session = this.getStoredSession();

      if (!session?.accessToken) {
        return null;
      }

      // Check if the token is still valid by attempting to get user profile
      const response = await fetch(`${this.apiUrl}/auth/profile`, {
        headers: {
          'Authorization': `Bearer ${session.accessToken}`,
        },
      });

      if (!response.ok) {
        // Token is invalid, clear session
        await this.signOut();
        return null;
      }

      // Token is still valid, return the current session
      return session;
    } catch (error) {
      console.error('Refresh session error:', error);
      // If refresh fails, clear the session
      await this.signOut();
      return null;
    }
  }

  /**
   * Checks if the user is authenticated
   */
  async isAuthenticated(): Promise<boolean> {
    const session = await this.getSession();
    return !!session && !session.isExpired;
  }

  /**
   * Stores the session in local storage
   */
  private storeSession(session: Session): void {
    try {
      // Store the session with a timestamp to help with expiration tracking
      const sessionWithTimestamp = {
        ...session,
        createdAt: Date.now()
      };
      localStorage.setItem(this.sessionKey, JSON.stringify(sessionWithTimestamp));
    } catch (error) {
      console.error('Failed to store session:', error);
    }
  }

  /**
   * Retrieves the stored session from local storage
   */
  private getStoredSession(): Session | null {
    try {
      const sessionStr = localStorage.getItem(this.sessionKey);
      if (!sessionStr) {
        return null;
      }

      const parsed = JSON.parse(sessionStr);

      // Extract the original session data (excluding createdAt)
      const { createdAt, ...sessionWithoutTimestamp } = parsed;

      // Check if session is expired based on creation time and assumed token lifetime (30 min)
      const now = Date.now();
      const tokenLifetime = 25 * 60 * 1000; // 25 minutes in milliseconds (conservative)
      const isExpired = createdAt && (now - createdAt > tokenLifetime);

      return { ...sessionWithoutTimestamp, isExpired };
    } catch (error) {
      console.error('Failed to get stored session:', error);
      return null;
    }
  }
}

// Create a singleton instance of the AuthClient
export const authClient = new AuthClient();

// Export the type definitions for external use
export type { SignUpData, SignInData, Session };