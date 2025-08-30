// Mock User Data Service
export class UserService {
  static async getCurrentUser(): Promise<any> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      uid: 'mock-user-id',
      name: 'Fitness Enthusiast',
      email: 'user@example.com',
      age: 28,
      height: 175,
      weight: 70,
      targetWeight: 65,
      createdAt: new Date(),
    };
  }

  static async getCurrentUserStats(): Promise<any> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      currentWeight: 70,
      targetWeight: 65,
      bmi: 22.9,
      stepsToday: 7543,
      caloriesBurned: 324,
      waterIntake: 6,
      weeklyProgress: [72, 71.5, 71, 70.5, 70.2, 70, 70],
    };
  }

  static async getSubscription(): Promise<{ plan: 'basic' | 'premium'; expiresAt: Date } | null> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      plan: 'basic', // or 'premium'
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    };
  }

  static async getAIUsage(): Promise<{ used: number; limit: number }> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      used: 3,
      limit: 5, // Basic plan limit, Premium has unlimited
    };
  }

  static async getTodayCalories(): Promise<{ consumed: number; target: number; deficit: number }> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      consumed: 1450,
      target: 2000,
      deficit: 550,
    };
  }

  static async updateProfile(data: any): Promise<void> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    console.log('Profile updated:', data);
  }

  static async logWeight(weight: number): Promise<void> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('Weight logged:', weight);
  }

  static async logCalories(calories: number, meal: string): Promise<void> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('Calories logged:', calories, meal);
  }

  static async setReminder(type: string, time: string): Promise<void> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('Reminder set:', type, time);
  }
}