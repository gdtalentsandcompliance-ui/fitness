import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Target, TrendingDown } from 'lucide-react-native';

interface CalorieTrackerProps {
  data: {
    consumed: number;
    target: number;
    deficit: number;
  };
  subscription: 'basic' | 'premium' | null;
}

export function CalorieTracker({ data, subscription }: CalorieTrackerProps) {
  const progressPercentage = (data.consumed / data.target) * 100;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Target size={24} color="#F59E0B" />
        <Text style={styles.title}>Daily Calories</Text>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View 
            style={[styles.progressFill, { width: `${Math.min(progressPercentage, 100)}%` }]} 
          />
        </View>
        <Text style={styles.progressText}>
          {data.consumed} / {data.target} calories
        </Text>
      </View>

      {subscription === 'premium' && (
        <View style={styles.deficitContainer}>
          <TrendingDown size={20} color="#10B981" />
          <Text style={styles.deficitText}>
            Calorie Deficit: {data.deficit} cal
          </Text>
        </View>
      )}

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Remaining</Text>
          <Text style={styles.statValue}>{data.target - data.consumed}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Progress</Text>
          <Text style={styles.statValue}>{progressPercentage.toFixed(0)}%</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginLeft: 8,
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#F59E0B',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
  },
  deficitContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ECFDF5',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  deficitText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#10B981',
    marginLeft: 8,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
  },
});