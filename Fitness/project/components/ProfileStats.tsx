import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Activity, Zap, Calendar, Award } from 'lucide-react-native';

interface ProfileStatsProps {
  stats: {
    totalWorkouts: number;
    totalCaloriesBurned: number;
    streakDays: number;
    achievementsUnlocked: number;
  };
}

export function ProfileStats({ stats }: ProfileStatsProps) {
  const statItems = [
    {
      icon: <Activity size={20} color="#8B5CF6" />,
      label: 'Workouts',
      value: stats.totalWorkouts.toString(),
    },
    {
      icon: <Zap size={20} color="#EF4444" />,
      label: 'Calories Burned',
      value: stats.totalCaloriesBurned.toLocaleString(),
    },
    {
      icon: <Calendar size={20} color="#10B981" />,
      label: 'Streak Days',
      value: stats.streakDays.toString(),
    },
    {
      icon: <Award size={20} color="#F59E0B" />,
      label: 'Achievements',
      value: stats.achievementsUnlocked.toString(),
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Stats</Text>
      <View style={styles.statsGrid}>
        {statItems.map((stat, index) => (
          <View key={index} style={styles.statCard}>
            <View style={styles.iconContainer}>
              {stat.icon}
            </View>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
  },
});