import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Crown, Check } from 'lucide-react-native';

interface SubscriptionCardProps {
  currentPlan: 'basic' | 'premium' | null;
  onUpgrade: () => void;
}

export function SubscriptionCard({ currentPlan, onUpgrade }: SubscriptionCardProps) {
  const basicFeatures = [
    'Beginner & Intermediate workouts',
    'Basic AI diet plans',
    '3-7 day progress logs',
    'Limited AI generations (5/month)',
  ];

  const premiumFeatures = [
    'All workout difficulty levels',
    'Advanced AI diet plans (Keto, Indian, Non-veg)',
    'Unlimited progress logs',
    'Unlimited AI generations',
    'Calorie deficit tracking',
    'Hydration reminders',
    'Export fitness reports',
    'Community forum access',
    '1-on-1 expert consultations',
    'Grocery list generator',
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Subscription Plans</Text>
      
      <View style={styles.plansContainer}>
        <View style={[styles.planCard, currentPlan === 'basic' && styles.currentPlan]}>
          <View style={styles.planHeader}>
            <Text style={styles.planName}>Basic</Text>
            <Text style={styles.planPrice}>₹99/month</Text>
          </View>
          
          <View style={styles.featuresList}>
            {basicFeatures.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <Check size={16} color="#10B981" />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>
          
          {currentPlan === 'basic' && (
            <View style={styles.currentBadge}>
              <Text style={styles.currentBadgeText}>Current Plan</Text>
            </View>
          )}
        </View>

        <View style={[styles.planCard, styles.premiumCard, currentPlan === 'premium' && styles.currentPlan]}>
          <View style={styles.planHeader}>
            <View style={styles.premiumTitle}>
              <Crown size={20} color="#F59E0B" />
              <Text style={styles.planName}>Premium</Text>
            </View>
            <Text style={styles.planPrice}>₹199/month</Text>
          </View>
          
          <View style={styles.featuresList}>
            {premiumFeatures.slice(0, 6).map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <Check size={16} color="#10B981" />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
            <Text style={styles.moreFeatures}>+ 4 more features</Text>
          </View>
          
          {currentPlan === 'premium' ? (
            <View style={styles.currentBadge}>
              <Text style={styles.currentBadgeText}>Current Plan</Text>
            </View>
          ) : (
            <TouchableOpacity style={styles.upgradeButton} onPress={onUpgrade}>
              <Text style={styles.upgradeButtonText}>Upgrade Now</Text>
            </TouchableOpacity>
          )}
        </View>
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
  plansContainer: {
    gap: 16,
  },
  planCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  premiumCard: {
    borderColor: '#F59E0B',
    borderWidth: 2,
  },
  currentPlan: {
    borderColor: '#10B981',
    backgroundColor: '#ECFDF5',
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  premiumTitle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  planName: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginLeft: 8,
  },
  planPrice: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#8B5CF6',
  },
  featuresList: {
    marginBottom: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#1F2937',
    marginLeft: 8,
    flex: 1,
  },
  moreFeatures: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    fontStyle: 'italic',
    marginTop: 4,
  },
  currentBadge: {
    backgroundColor: '#10B981',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  currentBadgeText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: 'white',
  },
  upgradeButton: {
    backgroundColor: '#8B5CF6',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  upgradeButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: 'white',
  },
});