import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { TrendingDown } from 'lucide-react-native';

const { width } = Dimensions.get('window');
const chartWidth = width - 48;

interface ProgressChartProps {
  data: number[];
}

export function ProgressChart({ data }: ProgressChartProps) {
  const maxValue = Math.max(...data);
  const minValue = Math.min(...data);
  const range = maxValue - minValue || 1;

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <TrendingDown size={24} color="#10B981" />
        <Text style={styles.title}>Weekly Progress</Text>
      </View>
      
      <View style={styles.chart}>
        <View style={styles.chartGrid}>
          {data.map((value, index) => {
            const height = ((value - minValue) / range) * 100 + 20;
            return (
              <View key={index} style={styles.barContainer}>
                <Text style={styles.valueLabel}>{value}</Text>
                <View 
                  style={[
                    styles.bar, 
                    { 
                      height: height,
                      backgroundColor: index === data.length - 1 ? '#8B5CF6' : '#E5E7EB'
                    }
                  ]} 
                />
                <Text style={styles.dayLabel}>{days[index]}</Text>
              </View>
            );
          })}
        </View>
      </View>
      
      <Text style={styles.subtitle}>Weight in kg over the past 7 days</Text>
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
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginLeft: 8,
  },
  chart: {
    height: 120,
    marginBottom: 12,
  },
  chartGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: '100%',
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  valueLabel: {
    fontSize: 10,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginBottom: 4,
  },
  bar: {
    width: 20,
    borderRadius: 4,
    marginBottom: 8,
  },
  dayLabel: {
    fontSize: 10,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  subtitle: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
  },
});