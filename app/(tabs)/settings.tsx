import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface SettingItem {
  id: string;
  title: string;
  subtitle?: string;
  type: 'toggle' | 'button' | 'info';
  value?: boolean;
  icon: string;
  action?: () => void;
}

export default function SettingsScreen() {
  const [settings, setSettings] = useState({
    notifications: true,
    autoConnect: false,
    voiceCommands: true,
    p2pOnly: true,
    darkMode: true,
    analytics: false,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const settingSections: { title: string; items: SettingItem[] }[] = [
    {
      title: 'Connection',
      items: [
        {
          id: 'auto-connect',
          title: 'Auto-Connect',
          subtitle: 'Automatically connect to available devices',
          type: 'toggle',
          value: settings.autoConnect,
          icon: 'link',
          action: () => toggleSetting('autoConnect'),
        },
        {
          id: 'p2p-only',
          title: 'P2P Only',
          subtitle: 'Only use direct peer-to-peer connections',
          type: 'toggle',
          value: settings.p2pOnly,
          icon: 'wifi',
          action: () => toggleSetting('p2pOnly'),
        },
      ],
    },
    {
      title: 'Features',
      items: [
        {
          id: 'voice-commands',
          title: 'Voice Commands',
          subtitle: 'Enable voice control for coding',
          type: 'toggle',
          value: settings.voiceCommands,
          icon: 'mic',
          action: () => toggleSetting('voiceCommands'),
        },
        {
          id: 'notifications',
          title: 'Notifications',
          subtitle: 'Get notified about tunnel events',
          type: 'toggle',
          value: settings.notifications,
          icon: 'notifications',
          action: () => toggleSetting('notifications'),
        },
      ],
    },
    {
      title: 'Privacy',
      items: [
        {
          id: 'analytics',
          title: 'Usage Analytics',
          subtitle: 'Help improve Toke by sharing anonymous usage data',
          type: 'toggle',
          value: settings.analytics,
          icon: 'analytics',
          action: () => toggleSetting('analytics'),
        },
        {
          id: 'clear-data',
          title: 'Clear Data',
          subtitle: 'Remove all cached data and connections',
          type: 'button',
          icon: 'trash',
          action: () => {
            Alert.alert(
              'Clear Data',
              'This will remove all your saved connections and settings. Are you sure?',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Clear', style: 'destructive' },
              ]
            );
          },
        },
      ],
    },
    {
      title: 'About',
      items: [
        {
          id: 'version',
          title: 'Version',
          subtitle: '1.0.0 (Beta)',
          type: 'info',
          icon: 'information-circle',
        },
        {
          id: 'website',
          title: 'Visit toke.sh',
          subtitle: 'Learn more about Toke',
          type: 'button',
          icon: 'globe',
          action: () => {
            // Open website
          },
        },
        {
          id: 'feedback',
          title: 'Send Feedback',
          subtitle: 'Help us improve Toke',
          type: 'button',
          icon: 'chatbubble',
          action: () => {
            // Open feedback form
          },
        },
      ],
    },
  ];

  const renderSettingItem = (item: SettingItem) => {
    return (
      <TouchableOpacity
        key={item.id}
        style={styles.settingItem}
        onPress={item.action}
        disabled={item.type === 'info'}
      >
        <View style={styles.settingIcon}>
          <Ionicons
            name={item.icon as any}
            size={24}
            color="#7c3aed"
          />
        </View>
        
        <View style={styles.settingContent}>
          <Text style={styles.settingTitle}>{item.title}</Text>
          {item.subtitle && (
            <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
          )}
        </View>

        <View style={styles.settingControl}>
          {item.type === 'toggle' && (
            <Switch
              value={item.value}
              onValueChange={item.action}
              trackColor={{ false: '#374151', true: '#7c3aed' }}
              thumbColor={item.value ? '#ffffff' : '#9ca3af'}
            />
          )}
          {item.type === 'button' && (
            <Ionicons
              name="chevron-forward"
              size={20}
              color="#6b7280"
            />
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Customize your Toke experience</Text>
      </View>

      {/* Profile Section */}
      <View style={styles.profileSection}>
        <LinearGradient
          colors={['#7c3aed', '#a78bfa']}
          style={styles.profileGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.profileContent}>
            <View style={styles.profileAvatar}>
              <Text style={styles.profileInitial}>U</Text>
            </View>
            <View style={styles.profileText}>
              <Text style={styles.profileName}>Anonymous User</Text>
              <Text style={styles.profileEmail}>Sign in to sync settings</Text>
            </View>
            <TouchableOpacity style={styles.signInButton}>
              <Text style={styles.signInText}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {settingSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionContent}>
              {section.items.map(renderSettingItem)}
            </View>
          </View>
        ))}

        {/* Cannabis Theme Notice */}
        <View style={styles.themeNotice}>
          <View style={styles.noticeIcon}>
            <Text style={styles.noticeEmoji}>🌍</Text>
          </View>
          <View style={styles.noticeContent}>
            <Text style={styles.noticeTitle}>Universal Development Platform</Text>
            <Text style={styles.noticeText}>
              Toke connects Everything to Everything - the universal AI development companion for any project, any language, any workflow.
            </Text>
          </View>
        </View>

        {/* Bottom Spacer */}
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0e0e0e',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#9ca3af',
  },
  profileSection: {
    marginHorizontal: 20,
    marginBottom: 32,
    borderRadius: 12,
    overflow: 'hidden',
  },
  profileGradient: {
    padding: 20,
  },
  profileContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileInitial: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  profileText: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  signInButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
  },
  signInText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#9ca3af',
    marginBottom: 12,
    marginHorizontal: 20,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  sectionContent: {
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2e2e2e',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2e2e2e',
  },
  settingIcon: {
    marginRight: 16,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ffffff',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#9ca3af',
  },
  settingControl: {
    marginLeft: 16,
  },
  themeNotice: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2e2e2e',
    marginHorizontal: 20,
    padding: 20,
    marginBottom: 20,
  },
  noticeIcon: {
    marginRight: 16,
  },
  noticeEmoji: {
    fontSize: 32,
  },
  noticeContent: {
    flex: 1,
  },
  noticeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  noticeText: {
    fontSize: 14,
    color: '#9ca3af',
    lineHeight: 20,
  },
});