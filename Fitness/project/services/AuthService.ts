// Mock Firebase Authentication Service
export class AuthService {
  private static currentUser: any = null;

  static async signIn(email: string, password: string): Promise<any> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock authentication validation
    if (email && password) {
      this.currentUser = {
        uid: 'mock-user-id',
        email,
        name: 'Fitness User',
      };
      return this.currentUser;
    }
    
    throw new Error('Invalid email or password');
  }

  static async signUp(email: string, password: string, userData: any): Promise<any> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock user creation
    this.currentUser = {
      uid: 'mock-user-id',
      email,
      ...userData,
    };
    
    return this.currentUser;
  }

  static async signOut(): Promise<void> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    this.currentUser = null;
  }

  static getCurrentUser(): any {
    return this.currentUser;
  }

  static isAuthenticated(): boolean {
    return this.currentUser !== null;
  }

  static async resetPassword(email: string): Promise<void> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Password reset email sent to:', email);
  }
}