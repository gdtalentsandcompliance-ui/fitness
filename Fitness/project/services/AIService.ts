// Mock AI Service for workout and diet plan generation
export class AIService {
  private static apiBaseUrl = 'https://api.boldai.dev'; // Mock API endpoint
  
  static async generateWorkout(
    tier: 'beginner' | 'intermediate' | 'advanced',
    subscription: 'basic' | 'premium' | null
  ): Promise<any> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock workout generation
    const workoutTemplates = {
      beginner: {
        title: 'AI Generated Beginner Workout',
        duration: '25 min',
        exercises: 8,
        calories: 180,
        type: 'full-body',
      },
      intermediate: {
        title: 'AI Generated Intermediate Workout',
        duration: '35 min',
        exercises: 12,
        calories: 280,
        type: 'strength',
      },
      advanced: {
        title: 'AI Generated Advanced Workout',
        duration: '50 min',
        exercises: 16,
        calories: 420,
        type: 'hiit',
      },
    };

    const template = workoutTemplates[tier];
    
    return {
      id: Date.now(),
      ...template,
      difficulty: tier,
      isPremium: tier === 'advanced',
      generatedAt: new Date(),
    };
  }

  static async generateDietPlan(
    dietType: 'vegetarian' | 'non-vegetarian' | 'keto' | 'indian',
    subscription: 'basic' | 'premium' | null
  ): Promise<any> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Mock diet plan generation
    const dietTemplates = {
      vegetarian: {
        title: 'AI Generated Vegetarian Plan',
        calories: 1800,
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        isPremium: false,
      },
      'non-vegetarian': {
        title: 'AI Generated High Protein Plan',
        calories: 2000,
        meals: ['Breakfast', 'Lunch', 'Dinner', 'Snack'],
        isPremium: true,
      },
      keto: {
        title: 'AI Generated Keto Plan',
        calories: 1600,
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        isPremium: true,
      },
      indian: {
        title: 'AI Generated Indian Plan',
        calories: 1900,
        meals: ['Breakfast', 'Lunch', 'Dinner', 'Evening Tea'],
        isPremium: true,
      },
    };

    const template = dietTemplates[dietType];
    
    return {
      id: Date.now(),
      ...template,
      type: dietType,
      generatedAt: new Date(),
    };
  }

  static async generateMotivationalTip(): Promise<string> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const tips = [
      "Every workout is a step closer to your goals. Keep pushing!",
      "Your body can do it. It's your mind you have to convince.",
      "Progress, not perfection. Every small step counts.",
      "The only bad workout is the one that didn't happen.",
      "Believe in yourself and you're halfway there.",
    ];
    
    return tips[Math.floor(Math.random() * tips.length)];
  }

  static async generateGroceryList(dietPlan: any): Promise<string[]> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock grocery list based on diet type
    const groceryLists = {
      vegetarian: [
        'Quinoa', 'Greek Yogurt', 'Spinach', 'Almonds', 'Sweet Potato',
        'Chickpeas', 'Avocado', 'Olive Oil', 'Bell Peppers', 'Berries'
      ],
      'non-vegetarian': [
        'Chicken Breast', 'Salmon', 'Eggs', 'Greek Yogurt', 'Broccoli',
        'Brown Rice', 'Sweet Potato', 'Almonds', 'Spinach', 'Avocado'
      ],
      keto: [
        'Avocado', 'Coconut Oil', 'Salmon', 'Eggs', 'Cheese',
        'Spinach', 'Broccoli', 'Almonds', 'Olive Oil', 'Cauliflower'
      ],
      indian: [
        'Basmati Rice', 'Dal (Lentils)', 'Paneer', 'Spinach', 'Tomatoes',
        'Onions', 'Ginger', 'Turmeric', 'Cumin', 'Yogurt'
      ],
    };
    
    return groceryLists[dietPlan.type as keyof typeof groceryLists] || groceryLists.vegetarian;
  }
}