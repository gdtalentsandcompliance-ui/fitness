import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Lock } from 'lucide-react-native';

interface PlanTierSelectorProps {
  selectedTier: 'beginner' | 'intermediate' | 'advanced';
  onTierChange: (tier: 'beginner' | 'intermediate' | 'advanced') => void;
  subscription: 'basic' | 'premium' | null;
}

export function PlanTierSelector({ selectedTier, onTierChange, subscription }: PlanTierSelectorProps) {
  const tiers = [
    { key: 'beginner', label: 'Beginner', isPremium: false },
    { key: 'intermediate', label: 'Intermediate', isPremium: false },
    { key: 'advanced', label: 'Advanced', isPremium: true },
  ] as const;

  const handleTierChange = (tier: 'beginner' | 'intermediate' | 'advanced') => {
    if (tier === 'advanced' && subscription !== 'premium') {
      Alert.alert(
        'Premium Feature',
        'Advanced workout plans are available with Premium subscription only.',
        [
          { text: 'OK' },
          { text: 'Upgrade', onPress: () => console.log('Navigate to subscription') },
        ]
      );
      return;
    }
    onTierChange(tier);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fitness Level</Text>
      <View style={styles.tierGrid}>
        {tiers.map((tier) => (
          <TouchableOpacity
            key={tier.key}
            style={[
              styles.tierButton,
              selectedTier === tier.key && styles.tierButtonActive,
              tier.isPremium && subscription !== 'premium' && styles.tierButtonLocked,
            ]}
            onPress={() => handleTierChange(tier.key)}
          >
            {tier.isPremium && subscription !== 'premium' && (
              <Lock size={16} color="#6B7280" style={styles.lockIcon} />
            )}
            <Text style={[
              styles.tierText,
              selectedTier === tier.key && styles.tierTextActive,
              tier.isPremium && subscription !== 'premium' && styles.tierTextLocked,
            ]}>
              {tier.label}
            </Text>
          </TouchableOpacity>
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
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 12,
  },
  tierGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tierButton: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 12,
    paddingVertical: 12,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierButtonActive: {
    backgroundColor: '#8B5CF6',
    borderColor: '#8B5CF6',
  },
  tierButtonLocked: {
    opacity: 0.6,
  },
  lockIcon: {
    marginRight: 4,
  },
  tierText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
  },
  tierTextActive: {
    color: 'white',
  },
  tierTextLocked: {
    color: '#6B7280',
  },
});