import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Utensils, Apple, Coffee, Zap, Clock, ShoppingCart, Lock } from 'lucide-react-native';
import { UserService } from '@/services/UserService';
import { AIService } from '@/services/AIService';
import { DietPlanCard } from '@/components/DietPlanCard';
import { CalorieTracker } from '@/components/CalorieTracker';

export default function NutritionScreen() {
  const [subscription, setSubscription] = useState<'basic' | 'premium' | null>('basic');
  const [selectedDietType, setSelectedDietType] = useState<'vegetarian' | 'non-vegetarian' | 'keto' | 'indian'>('vegetarian');
  const [dietPlans, setDietPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiUsage, setAiUsage] = useState({ used: 3, limit: 5 });
  const [dailyCalories, setDailyCalories] = useState({
    consumed: 1450,
    target: 2000,
    deficit: 550,
  });

  useEffect(() => {
    loadSubscription();
    loadDietPlans();
    loadAIUsage();
    loadCalorieData();
  }, []);

  const loadSubscription = async () => {
    try {
      const subData = await UserService.getSubscription();
      setSubscription(subData?.plan || null);
    } catch (error) {
      console.error('Error loading subscription:', error);
    }
  };

  const loadDietPlans = async () => {
    const mockPlans = [
      {
        id: 1,
        title: 'Balanced Vegetarian',
        type: 'vegetarian',
        calories: 1800,
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        isPremium: false,
      },
      {
        id: 2,
        title: 'High Protein Non-Veg',
        type: 'non-vegetarian',
        calories: 2000,
        meals: ['Breakfast', 'Lunch', 'Dinner', 'Snack'],
        isPremium: true,
      },
      {
        id: 3,
        title: 'Keto Fat Burner',
        type: 'keto',
        calories: 1600,
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        isPremium: true,
      },
      {
        id: 4,
        title: 'Traditional Indian',
        type: 'indian',
        calories: 1900,
        meals: ['Breakfast', 'Lunch', 'Dinner', 'Evening Tea'],
        isPremium: true,
      },
    ];
    setDietPlans(mockPlans);
  };

  const loadAIUsage = async () => {
    try {
      const usage = await UserService.getAIUsage();
      setAiUsage(usage);
    } catch (error) {
      console.error('Error loading AI usage:', error);
    }
  };

  const loadCalorieData = async () => {
    try {
      const data = await UserService.getTodayCalories();
      setDailyCalories(data);
    } catch (error) {
      console.error('Error loading calorie data:', error);
    }
  };

  const generateAIDietPlan = async () => {
    if (subscription === 'basic' && aiUsage.used >= aiUsage.limit) {
      Alert.alert(
        'AI Limit Reached',
        'You have reached your AI diet plan generation limit for this month. Upgrade to Premium for unlimited AI plans!',
        [
          { text: 'OK' },
          { text: 'Upgrade', onPress: () => console.log('Navigate to subscription') },
        ]
      );
      return;
    }

    const premiumDietTypes = ['non-vegetarian', 'keto', 'indian'];
    if (subscription === 'basic' && premiumDietTypes.includes(selectedDietType)) {
      Alert.alert(
        'Premium Feature',
        'Advanced diet types are available with Premium subscription only.',
        [
          { text: 'OK' },
          { text: 'Upgrade', onPress: () => console.log('Navigate to subscription') },
        ]
      );
      return;
    }

    setLoading(true);
    try {
      const newPlan = await AIService.generateDietPlan(selectedDietType, subscription);
      setDietPlans(prev => [newPlan, ...prev]);
      
      if (subscription === 'basic') {
        setAiUsage(prev => ({ ...prev, used: prev.used + 1 }));
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const dietTypes = [
    { key: 'vegetarian', label: 'Vegetarian', isPremium: false },
    { key: 'non-vegetarian', label: 'Non-Vegetarian', isPremium: true },
    { key: 'keto', label: 'Keto', isPremium: true },
    { key: 'indian', label: 'Indian', isPremium: true },
  ] as const;

  const filteredPlans = dietPlans.filter(plan => 
    plan.type === selectedDietType && 
    (subscription === 'premium' || !plan.isPremium)
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Nutrition Plans</Text>
        <Text style={styles.subtitle}>AI-powered diet plans tailored for you</Text>
      </View>

      <View style={styles.content}>
        <CalorieTracker data={dailyCalories} subscription={subscription} />

        <View style={styles.dietTypeSelector}>
          <Text style={styles.selectorTitle}>Diet Preference</Text>
          <View style={styles.dietTypeGrid}>
            {dietTypes.map((type) => (
              <TouchableOpacity
                key={type.key}
                style={[
                  styles.dietTypeButton,
                  selectedDietType === type.key && styles.dietTypeButtonActive,
                  type.isPremium && subscription !== 'premium' && styles.dietTypeButtonLocked,
                ]}
                onPress={() => {
                  if (type.isPremium && subscription !== 'premium') {
                    Alert.alert('Premium Feature', 'This diet type is available with Premium subscription only.');
                    return;
                  }
                  setSelectedDietType(type.key);
                }}
              >
                {type.isPremium && subscription !== 'premium' && (
                  <Lock size={14} color="#6B7280" style={styles.lockIcon} />
                )}
                <Text style={[
                  styles.dietTypeText,
                  selectedDietType === type.key && styles.dietTypeTextActive,
                  type.isPremium && subscription !== 'premium' && styles.dietTypeTextLocked,
                ]}>
                  {type.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.aiSection}>
          <View style={styles.aiHeader}>
            <Text style={styles.aiTitle}>AI Diet Generator</Text>
            {subscription === 'basic' && (
              <Text style={styles.aiUsage}>
                {aiUsage.used}/{aiUsage.limit} this month
              </Text>
            )}
          </View>
          <TouchableOpacity
            style={[
              styles.generateButton,
              (subscription === 'basic' && aiUsage.used >= aiUsage.limit) && styles.generateButtonDisabled
            ]}
            onPress={generateAIDietPlan}
            disabled={loading || (subscription === 'basic' && aiUsage.used >= aiUsage.limit)}
          >
            <Zap size={20} color="white" />
            <Text style={styles.generateButtonText}>
              {loading ? 'Generating...' : 'Generate AI Diet Plan'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.plansSection}>
          <Text style={styles.sectionTitle}>
            {selectedDietType.charAt(0).toUpperCase() + selectedDietType.slice(1)} Plans
          </Text>
          
          {filteredPlans.map((plan) => (
            <DietPlanCard
              key={plan.id}
              plan={plan}
              subscription={subscription}
              onPress={() => console.log('View diet plan:', plan.title)}
            />
          ))}

          {filteredPlans.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>
                No diet plans available for this preference with your current plan
              </Text>
            </View>
          )}
        </View>

        {subscription === 'premium' && (
          <View style={styles.premiumFeatures}>
            <TouchableOpacity style={styles.groceryButton}>
              <ShoppingCart size={20} color="#10B981" />
              <Text style={styles.groceryButtonText}>Generate Grocery List</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 24,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  content: {
    padding: 24,
  },
  dietTypeSelector: {
    marginBottom: 24,
  },
  selectorTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 12,
  },
  dietTypeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  dietTypeButton: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dietTypeButtonActive: {
    backgroundColor: '#8B5CF6',
    borderColor: '#8B5CF6',
  },
  dietTypeButtonLocked: {
    opacity: 0.6,
  },
  lockIcon: {
    marginRight: 4,
  },
  dietTypeText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
  },
  dietTypeTextActive: {
    color: 'white',
  },
  dietTypeTextLocked: {
    color: '#6B7280',
  },
  aiSection: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  aiHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  aiTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
  },
  aiUsage: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  generateButton: {
    backgroundColor: '#10B981',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  generateButtonDisabled: {
    opacity: 0.5,
  },
  generateButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: 'white',
    marginLeft: 8,
  },
  plansSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 16,
  },
  emptyState: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
  },
  premiumFeatures: {
    marginTop: 16,
  },
  groceryButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#10B981',
  },
  groceryButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#10B981',
    marginLeft: 8,
  },
});