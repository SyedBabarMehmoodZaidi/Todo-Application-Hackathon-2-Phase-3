import { authClient } from '@/lib/auth';

/**
 * Handles JWT token operations in the frontend
 */
export class JwtHandler {
  /**
   * Gets the current JWT token from the auth session
   */
  static async getToken(): Promise<string | null> {
    try {
      const session = await authClient.getSession();
      return session?.accessToken || null;
    } catch (error) {
      console.error('Error getting token:', error);
      return null;
    }
  }

  /**
   * Verifies if the current token is valid
   */
  static async isTokenValid(): Promise<boolean> {
    try {
      const session = await authClient.getSession();
      return !!session && !session.isExpired;
    } catch (error) {
      console.error('Error validating token:', error);
      return false;
    }
  }

  /**
   * Refreshes the JWT token if needed
   */
  static async refreshToken(): Promise<boolean> {
    try {
      const refreshed = await authClient.refreshSession();
      return !!refreshed;
    } catch (error) {
      console.error('Error refreshing token:', error);
      return false;
    }
  }

  /**
   * Clears the current token (logout)
   */
  static async clearToken(): Promise<void> {
    try {
      await authClient.signOut();
    } catch (error) {
      console.error('Error clearing token:', error);
    }
  }
}