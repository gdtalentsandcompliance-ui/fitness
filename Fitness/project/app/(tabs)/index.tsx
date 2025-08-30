import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Activity, TrendingUp, Target, Calendar, Zap, Droplets } from 'lucide-react-native';
import { UserService } from '@/services/UserService';
import { MetricsCard } from '@/components/MetricsCard';
import { ProgressChart } from '@/components/ProgressChart';
import { QuickActions } from '@/components/QuickActions';

const { width } = Dimensions.get('window');

export default function Dashboard() {
  const [userStats, setUserStats] = useState({
    currentWeight: 70,
    targetWeight: 65,
    bmi: 22.5,
    stepsToday: 7543,
    caloriesBurned: 324,
    waterIntake: 6,
    weeklyProgress: [68, 69, 70, 69.5, 69, 68.8, 70],
  });

  const [subscription, setSubscription] = useState<'basic' | 'premium' | null>('basic');

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userData = await UserService.getCurrentUserStats();
      const subData = await UserService.getSubscription();
      setUserStats(userData);
      setSubscription(subData?.plan || null);
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const calculateBMI = (weight: number, height: number) => {
    return (weight / ((height / 100) ** 2)).toFixed(1);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={['#8B5CF6', '#3B82F6']} style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Good Morning!</Text>
          <Text style={styles.username}>Ready for today's workout?</Text>
        </View>
        {subscription && (
          <View style={[styles.subscriptionBadge, subscription === 'premium' ? styles.premiumBadge : styles.basicBadge]}>
            <Text style={styles.subscriptionText}>
              {subscription === 'premium' ? 'Premium' : 'Basic'} Plan
            </Text>
          </View>
        )}
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.metricsGrid}>
          <MetricsCard
            icon={<TrendingUp size={24} color="#10B981" />}
            title="Current Weight"
            value={`${userStats.currentWeight} kg`}
            subtitle="Target: 65 kg"
            backgroundColor="#ECFDF5"
          />
          <MetricsCard
            icon={<Target size={24} color="#F59E0B" />}
            title="BMI"
            value={userStats.bmi.toString()}
            subtitle="Normal range"
            backgroundColor="#FFFBEB"
          />
        </View>

        <View style={styles.metricsGrid}>
          <MetricsCard
            icon={<Activity size={24} color="#3B82F6" />}
            title="Steps Today"
            value={userStats.stepsToday.toLocaleString()}
            subtitle="Goal: 10,000"
            backgroundColor="#EFF6FF"
          />
          <MetricsCard
            icon={<Zap size={24} color="#EF4444" />}
            title="Calories"
            value={`${userStats.caloriesBurned}`}
            subtitle="Burned today"
            backgroundColor="#FEF2F2"
          />
        </View>

        <ProgressChart data={userStats.weeklyProgress} />

        <QuickActions subscription={subscription} />

        {subscription === 'premium' && (
          <View style={styles.hydrationCard}>
            <View style={styles.cardHeader}>
              <Droplets size={24} color="#06B6D4" />
              <Text style={styles.cardTitle}>Hydration Tracker</Text>
            </View>
            <View style={styles.hydrationProgress}>
              <Text style={styles.hydrationText}>
                {userStats.waterIntake}/8 glasses today
              </Text>
              <View style={styles.hydrationBar}>
                <View 
                  style={[
                    styles.hydrationFill, 
                    { width: `${(userStats.waterIntake / 8) * 100}%` }
                  ]} 
                />
              </View>
            </View>
          </View>
        )}

        <View style={styles.motivationCard}>
          <Text style={styles.motivationTitle}>Today's Motivation</Text>
          <Text style={styles.motivationText}>
            "The only bad workout is the one that didn't happen. Keep pushing forward!"
          </Text>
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
  },
  headerContent: {
    marginBottom: 16,
  },
  greeting: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: 'white',
    marginBottom: 4,
  },
  username: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: 'white',
    opacity: 0.9,
  },
  subscriptionBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  basicBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  premiumBadge: {
    backgroundColor: 'rgba(251, 191, 36, 0.9)',
  },
  subscriptionText: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    color: 'white',
  },
  content: {
    padding: 24,
  },
  metricsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  hydrationCard: {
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
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginLeft: 8,
  },
  hydrationProgress: {
    alignItems: 'center',
  },
  hydrationText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginBottom: 8,
  },
  hydrationBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  hydrationFill: {
    height: '100%',
    backgroundColor: '#06B6D4',
    borderRadius: 4,
  },
  motivationCard: {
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
  motivationTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 8,
  },
  motivationText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    lineHeight: 20,
    fontStyle: 'italic',
  },
});