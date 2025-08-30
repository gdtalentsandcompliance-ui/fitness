import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Play, Plus, Clock, Target } from 'lucide-react-native';

interface QuickActionsProps {
  subscription: 'basic' | 'premium' | null;
}

export function QuickActions({ subscription }: QuickActionsProps) {
  const actions = [
    {
      title: 'Start Workout',
      icon: <Play size={20} color="white" />,
      backgroundColor: '#8B5CF6',
      onPress: () => console.log('Start workout'),
    },
    {
      title: 'Log Weight',
      icon: <Plus size={20} color="white" />,
      backgroundColor: '#10B981',
      onPress: () => console.log('Log weight'),
    },
    {
      title: 'Set Reminder',
      icon: <Clock size={20} color="white" />,
      backgroundColor: '#F59E0B',
      onPress: () => console.log('Set reminder'),
    },
    {
      title: 'Set Goal',
      icon: <Target size={20} color="white" />,
      backgroundColor: '#EF4444',
      onPress: () => console.log('Set goal'),
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quick Actions</Text>
      <View style={styles.actionsGrid}>
        {actions.map((action, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.actionButton, { backgroundColor: action.backgroundColor }]}
            onPress={action.onPress}
          >
            {action.icon}
            <Text style={styles.actionText}>{action.title}</Text>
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
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '48%',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  actionText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: 'white',
    marginTop: 8,
    textAlign: 'center',
  },
});