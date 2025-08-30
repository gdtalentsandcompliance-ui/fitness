import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Play, Clock, Zap, Crown, Lock } from 'lucide-react-native';

interface WorkoutCardProps {
  plan: {
    id: number;
    title: string;
    duration: string;
    difficulty: string;
    exercises: number;
    calories: number;
    type: string;
    isPremium: boolean;
  };
  subscription: 'basic' | 'premium' | null;
  onPress: () => void;
}

export function WorkoutCard({ plan, subscription, onPress }: WorkoutCardProps) {
  const canAccess = subscription === 'premium' || !plan.isPremium;
  
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '#10B981';
      case 'intermediate': return '#F59E0B';
      case 'advanced': return '#EF4444';
      default: return '#6B7280';
    }
  };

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
        <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(plan.difficulty) }]}>
          <Text style={styles.difficultyText}>{plan.difficulty}</Text>
        </View>
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Clock size={16} color="#6B7280" />
          <Text style={[styles.statText, !canAccess && styles.textLocked]}>{plan.duration}</Text>
        </View>
        <View style={styles.stat}>
          <Zap size={16} color="#6B7280" />
          <Text style={[styles.statText, !canAccess && styles.textLocked]}>{plan.calories} cal</Text>
        </View>
        <View style={styles.stat}>
          <Text style={[styles.statText, !canAccess && styles.textLocked]}>{plan.exercises} exercises</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={[styles.workoutType, !canAccess && styles.textLocked]}>
          {plan.type.toUpperCase()}
        </Text>
        {canAccess && (
          <View style={styles.playButton}>
            <Play size={16} color="white" />
          </View>
        )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    flex: 1,
  },
  textLocked: {
    color: '#9CA3AF',
  },
  premiumBadge: {
    marginLeft: 8,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  difficultyText: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    color: 'white',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginLeft: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  workoutType: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    color: '#8B5CF6',
    letterSpacing: 1,
  },
  playButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
  },
});