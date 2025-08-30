import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { MessageCircle, Calendar, Users, Award, Lock, Plus } from 'lucide-react-native';
import { UserService } from '@/services/UserService';
import { CommunityPost } from '@/components/CommunityPost';
import { ConsultationBooking } from '@/components/ConsultationBooking';

export default function CommunityScreen() {
  const [subscription, setSubscription] = useState<'basic' | 'premium' | null>('basic');
  const [activeTab, setActiveTab] = useState<'forum' | 'consultation'>('forum');
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    loadSubscription();
    loadCommunityPosts();
  }, []);

  const loadSubscription = async () => {
    try {
      const subData = await UserService.getSubscription();
      setSubscription(subData?.plan || null);
    } catch (error) {
      console.error('Error loading subscription:', error);
    }
  };

  const loadCommunityPosts = async () => {
    const mockPosts = [
      {
        id: 1,
        author: 'Sarah M.',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
        content: 'Just completed my first month with FitAI! Lost 3kg and feeling amazing. The Premium diet plans are incredible!',
        likes: 24,
        comments: 8,
        timestamp: '2h ago',
        isPremiumUser: true,
      },
      {
        id: 2,
        author: 'Mike R.',
        avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
        content: 'Anyone tried the keto meal plans? Looking for some motivation and tips!',
        likes: 12,
        comments: 15,
        timestamp: '4h ago',
        isPremiumUser: false,
      },
      {
        id: 3,
        author: 'Priya S.',
        avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
        content: 'The AI workout generator suggested perfect exercises for my back pain recovery. Premium is worth every penny!',
        likes: 35,
        comments: 6,
        timestamp: '6h ago',
        isPremiumUser: true,
      },
    ];
    setPosts(mockPosts);
  };

  const handlePremiumFeature = () => {
    Alert.alert(
      'Premium Feature',
      'Community forum and consultations are available with Premium subscription only.',
      [
        { text: 'OK' },
        { text: 'Upgrade', onPress: () => console.log('Navigate to subscription') },
      ]
    );
  };

  if (subscription !== 'premium') {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Community</Text>
          <Text style={styles.subtitle}>Connect with fellow fitness enthusiasts</Text>
        </View>

        <View style={styles.lockedContent}>
          <View style={styles.lockContainer}>
            <Lock size={48} color="#8B5CF6" />
            <Text style={styles.lockTitle}>Premium Feature</Text>
            <Text style={styles.lockDescription}>
              Join our exclusive community forum and book 1-on-1 consultations with fitness experts.
            </Text>
            
            <View style={styles.premiumFeaturesList}>
              <View style={styles.featureItem}>
                <MessageCircle size={20} color="#10B981" />
                <Text style={styles.featureText}>Community Forum Access</Text>
              </View>
              <View style={styles.featureItem}>
                <Calendar size={20} color="#10B981" />
                <Text style={styles.featureText}>Expert Consultations</Text>
              </View>
              <View style={styles.featureItem}>
                <Award size={20} color="#10B981" />
                <Text style={styles.featureText}>Achievement Sharing</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.upgradeButton} onPress={handlePremiumFeature}>
              <Text style={styles.upgradeButtonText}>Upgrade to Premium</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Community</Text>
        <Text style={styles.subtitle}>Connect with fellow fitness enthusiasts</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.tabSelector}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'forum' && styles.tabActive]}
            onPress={() => setActiveTab('forum')}
          >
            <MessageCircle size={20} color={activeTab === 'forum' ? 'white' : '#6B7280'} />
            <Text style={[styles.tabText, activeTab === 'forum' && styles.tabTextActive]}>
              Forum
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'consultation' && styles.tabActive]}
            onPress={() => setActiveTab('consultation')}
          >
            <Calendar size={20} color={activeTab === 'consultation' ? 'white' : '#6B7280'} />
            <Text style={[styles.tabText, activeTab === 'consultation' && styles.tabTextActive]}>
              Consultation
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'forum' ? (
          <View style={styles.forumSection}>
            <TouchableOpacity style={styles.createPostButton}>
              <Plus size={20} color="#8B5CF6" />
              <Text style={styles.createPostText}>Create New Post</Text>
            </TouchableOpacity>

            {posts.map((post) => (
              <CommunityPost key={post.id} post={post} />
            ))}
          </View>
        ) : (
          <ConsultationBooking />
        )}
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
    backgroundColor: 'white',
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  content: {
    padding: 24,
  },
  lockedContent: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  lockContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  lockTitle: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginTop: 16,
    marginBottom: 8,
  },
  lockDescription: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  premiumFeaturesList: {
    alignSelf: 'stretch',
    marginBottom: 24,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#1F2937',
    marginLeft: 12,
  },
  upgradeButton: {
    backgroundColor: '#8B5CF6',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  upgradeButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: 'white',
  },
  tabSelector: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 4,
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#8B5CF6',
  },
  tabText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#6B7280',
    marginLeft: 8,
  },
  tabTextActive: {
    color: 'white',
  },
  forumSection: {
    marginBottom: 24,
  },
  createPostButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#8B5CF6',
  },
  createPostText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#8B5CF6',
    marginLeft: 8,
  },
});