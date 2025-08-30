import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Utensils, Clock, Crown, Lock } from 'lucide-react-native';

interface DietPlanCardProps {
  plan: {
    id: number;
    title: string;
    type: string;
    calories: number;
    meals: string[];
    isPremium: boolean;
  };
  subscription: 'basic' | 'premium' | null;
  onPress: () => void;
}

export function DietPlanCard({ plan, subscription, onPress }: DietPlanCardProps) {
  const canAccess = subscription === 'premium' || !plan.isPremium;

  const handlePress = () => {
    if (!canAccess) {
      return;
    }
    onPress();
  };

  return (
    <TouchableOpacity 
      style={[styles.card, !canAccess && styles.cardLocked]} 
      onPress={handlePress}
      disabled={!canAccess}
    >
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Utensils size={20} color="#10B981" />
          <Text style={[styles.title, !canAccess && styles.textLocked]}>{plan.title}</Text>
          {plan.isPremium && (
            <View style={styles.premiumBadge}>
              {subscription === 'premium' ? (
                <Crown size={14} color="#F59E0B" />
              ) : (
                <Lock size={14} color="#6B7280" />
              )}
            </View>
          )}
        </View>
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={[styles.statLabel, !canAccess && styles.textLocked]}>Calories</Text>
          <Text style={[styles.statValue, !canAccess && styles.textLocked]}>{plan.calories}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={[styles.statLabel, !canAccess && styles.textLocked]}>Meals</Text>
          <Text style={[styles.statValue, !canAccess && styles.textLocked]}>{plan.meals.length}</Text>
        </View>
      </View>

      <View style={styles.meals}>
        {plan.meals.map((meal, index) => (
          <View key={index} style={styles.mealTag}>
            <Text style={[styles.mealText, !canAccess && styles.textLocked]}>{meal}</Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardLocked: {
    opacity: 0.6,
  },
  header: {
    marginBottom: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginLeft: 8,
    flex: 1,
  },
  textLocked: {
    color: '#9CA3AF',
  },
  premiumBadge: {
    marginLeft: 8,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  stat: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
  },
  meals: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  mealTag: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 8,
    marginBottom: 4,
  },
  mealText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
});