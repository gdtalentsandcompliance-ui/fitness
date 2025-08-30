import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { User, Settings, Crown, LogOut, Download, Bell } from 'lucide-react-native';
import { router } from 'expo-router';
import { AuthService } from '@/services/AuthService';
import { UserService } from '@/services/UserService';
import { SubscriptionCard } from '@/components/SubscriptionCard';
import { ProfileStats } from '@/components/ProfileStats';

export default function ProfileScreen() {
  const [user, setUser] = useState<any>(null);
  const [subscription, setSubscription] = useState<'basic' | 'premium' | null>(null);
  const [stats, setStats] = useState({
    totalWorkouts: 45,
    totalCaloriesBurned: 12450,
    streakDays: 7,
    achievementsUnlocked: 12,
  });

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userData = await UserService.getCurrentUser();
      const subData = await UserService.getSubscription();
      setUser(userData);
      setSubscription(subData?.plan || null);
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await AuthService.signOut();
              router.replace('/(auth)/login');
            } catch (error: any) {
              Alert.alert('Error', error.message);
            }
          },
        },
      ]
    );
  };

  const handleExportData = () => {
    if (subscription !== 'premium') {
      Alert.alert(
        'Premium Feature',
        'Data export is available with Premium subscription only.',
        [
          { text: 'OK' },
          { text: 'Upgrade', onPress: () => console.log('Navigate to subscription') },
        ]
      );
      return;
    }
    Alert.alert('Export Data', 'Your fitness data will be exported shortly.');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity style={styles.settingsButton}>
          <Settings size={24} color="#6B7280" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <User size={32} color="white" />
          </View>
          <Text style={styles.name}>{user?.name || 'Fitness Enthusiast'}</Text>
          <Text style={styles.email}>{user?.email || 'user@example.com'}</Text>
          {subscription && (
            <View style={[
              styles.subscriptionBadge,
              subscription === 'premium' ? styles.premiumBadge : styles.basicBadge
            ]}>
              {subscription === 'premium' && <Crown size={16} color="#F59E0B" />}
              <Text style={styles.subscriptionText}>
                {subscription === 'premium' ? 'Premium Member' : 'Basic Member'}
              </Text>
            </View>
          )}
        </View>

        <ProfileStats stats={stats} />

        <SubscriptionCard 
          currentPlan={subscription} 
          onUpgrade={() => console.log('Navigate to subscription')}
        />

        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>Actions</Text>
          
          <TouchableOpacity style={styles.actionItem}>
            <Bell size={20} color="#6B7280" />
            <Text style={styles.actionText}>Notification Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionItem}
            onPress={handleExportData}
          >
            <Download size={20} color="#6B7280" />
            <Text style={styles.actionText}>Export Data</Text>
            {subscription !== 'premium' && (
              <Lock size={16} color="#6B7280" style={styles.lockIcon} />
            )}
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionItem, styles.logoutItem]}
            onPress={handleLogout}
          >
            <LogOut size={20} color="#EF4444" />
            <Text style={[styles.actionText, styles.logoutText]}>Logout</Text>
          </TouchableOpacity>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 24,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
  },
  settingsButton: {
    padding: 8,
  },
  content: {
    padding: 24,
  },
  profileCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginBottom: 16,
  },
  subscriptionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  basicBadge: {
    backgroundColor: '#EFF6FF',
  },
  premiumBadge: {
    backgroundColor: '#FEF3C7',
  },
  subscriptionText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginLeft: 4,
  },
  actionsSection: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 16,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  actionText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#1F2937',
    marginLeft: 12,
    flex: 1,
  },
  lockIcon: {
    marginLeft: 8,
  },
  logoutItem: {
    borderBottomWidth: 0,
  },
  logoutText: {
    color: '#EF4444',
  },
});