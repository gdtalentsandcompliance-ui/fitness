import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Play, Clock, Zap, Star, Lock } from 'lucide-react-native';
import { UserService } from '@/services/UserService';
import { AIService } from '@/services/AIService';
import { WorkoutCard } from '@/components/WorkoutCard';
import { PlanTierSelector } from '@/components/PlanTierSelector';

export default function WorkoutsScreen() {
  const [subscription, setSubscription] = useState<'basic' | 'premium' | null>('basic');
  const [selectedTier, setSelectedTier] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [workoutPlans, setWorkoutPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiUsage, setAiUsage] = useState({ used: 2, limit: 5 });

  useEffect(() => {
    loadSubscription();
    loadWorkoutPlans();
    loadAIUsage();
  }, []);

  const loadSubscription = async () => {
    try {
      const subData = await UserService.getSubscription();
      setSubscription(subData?.plan || null);
    } catch (error) {
      console.error('Error loading subscription:', error);
    }
  };

  const loadWorkoutPlans = async () => {
    const mockPlans = [
      {
        id: 1,
        title: 'Morning Energy Boost',
        duration: '20 min',
        difficulty: 'beginner',
        exercises: 8,
        calories: 150,
        type: 'cardio',
        isPremium: false,
      },
      {
        id: 2,
        title: 'Strength Foundation',
        duration: '35 min',
        difficulty: 'intermediate',
        exercises: 12,
        calories: 250,
        type: 'strength',
        isPremium: false,
      },
      {
        id: 3,
        title: 'HIIT Power Session',
        duration: '45 min',
        difficulty: 'advanced',
        exercises: 15,
        calories: 400,
        type: 'hiit',
        isPremium: true,
      },
      {
        id: 4,
        title: 'Athletic Performance',
        duration: '60 min',
        difficulty: 'advanced',
        exercises: 20,
        calories: 500,
        type: 'athletic',
        isPremium: true,
      },
    ];
    setWorkoutPlans(mockPlans);
  };

  const loadAIUsage = async () => {
    try {
      const usage = await UserService.getAIUsage();
      setAiUsage(usage);
    } catch (error) {
      console.error('Error loading AI usage:', error);
    }
  };

  const generateAIWorkout = async () => {
    if (subscription === 'basic' && aiUsage.used >= aiUsage.limit) {
      Alert.alert(
        'AI Limit Reached',
        'You have reached your AI workout generation limit for this month. Upgrade to Premium for unlimited AI workouts!',
        [
          { text: 'OK' },
          { text: 'Upgrade', onPress: () => console.log('Navigate to subscription') },
        ]
      );
      return;
    }

    setLoading(true);
    try {
      const newWorkout = await AIService.generateWorkout(selectedTier, subscription);
      setWorkoutPlans(prev => [newWorkout, ...prev]);
      
      if (subscription === 'basic') {
        setAiUsage(prev => ({ ...prev, used: prev.used + 1 }));
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const canAccessTier = (tier: string) => {
    if (subscription === 'premium') return true;
    return tier === 'beginner' || tier === 'intermediate';
  };

  const filteredPlans = workoutPlans.filter(plan => 
    plan.difficulty === selectedTier && 
    (subscription === 'premium' || !plan.isPremium)
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Workout Plans</Text>
        <Text style={styles.subtitle}>Choose your fitness level and start training</Text>
      </View>

      <View style={styles.content}>
        <PlanTierSelector 
          selectedTier={selectedTier}
          onTierChange={setSelectedTier}
          subscription={subscription}
        />

        <View style={styles.aiSection}>
          <View style={styles.aiHeader}>
            <Text style={styles.aiTitle}>AI Workout Generator</Text>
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
            onPress={generateAIWorkout}
            disabled={loading || (subscription === 'basic' && aiUsage.used >= aiUsage.limit)}
          >
            <Zap size={20} color="white" />
            <Text style={styles.generateButtonText}>
              {loading ? 'Generating...' : 'Generate AI Workout'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.plansSection}>
          <Text style={styles.sectionTitle}>
            {selectedTier.charAt(0).toUpperCase() + selectedTier.slice(1)} Workouts
          </Text>
          
          {filteredPlans.map((plan) => (
            <WorkoutCard
              key={plan.id}
              plan={plan}
              subscription={subscription}
              onPress={() => console.log('Start workout:', plan.title)}
            />
          ))}

          {filteredPlans.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>
                No workouts available for this tier with your current plan
              </Text>
            </View>
          )}
        </View>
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
    backgroundColor: '#8B5CF6',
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
});