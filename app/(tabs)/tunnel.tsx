import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Linking from 'expo-linking';

interface TunnelConnection {
  id: string;
  deviceName: string;
  publicUrl: string;
  isP2P: boolean;
  isSecure: boolean;
  backend: string;
  connectedAt: Date;
  status: 'connected' | 'connecting' | 'disconnected';
}

export default function TunnelScreen() {
  const [connections, setConnections] = useState<TunnelConnection[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  // Mock connection for demonstration
  useEffect(() => {
    // Simulate existing connection
    const mockConnection: TunnelConnection = {
      id: '1',
      deviceName: 'MacBook Pro M1 Max',
      publicUrl: 'https://p2p.toke.sh/webrtc/abc123def456',
      isP2P: true,
      isSecure: true,
      backend: 'webrtc',
      connectedAt: new Date(Date.now() - 300000), // 5 minutes ago
      status: 'connected',
    };
    
    // Uncomment to show mock connection
    // setConnections([mockConnection]);
  }, []);

  const scanForDevices = async () => {
    setIsScanning(true);
    
    try {
      // TODO: Implement actual QR code scanning
      // This would use expo-camera to scan QR codes
      Alert.alert(
        'QR Code Scanner',
        'QR code scanning will be implemented with expo-camera. For now, simulating device discovery...'
      );

      // Simulate scanning delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock discovered device
      const newConnection: TunnelConnection = {
        id: Date.now().toString(),
        deviceName: 'MacBook Pro M1 Max',
        publicUrl: 'https://p2p.toke.sh/webrtc/' + Math.random().toString(36).substr(2, 12),
        isP2P: true,
        isSecure: true,
        backend: 'webrtc',
        connectedAt: new Date(),
        status: 'connecting',
      };

      setConnections(prev => [...prev, newConnection]);
      setIsConnecting(true);

      // Simulate connection process
      setTimeout(() => {
        setConnections(prev => 
          prev.map(conn => 
            conn.id === newConnection.id 
              ? { ...conn, status: 'connected' as const }
              : conn
          )
        );
        setIsConnecting(false);
      }, 3000);

    } catch (error) {
      Alert.alert('Error', 'Failed to scan for devices');
    } finally {
      setIsScanning(false);
    }
  };

  const disconnectDevice = (connectionId: string) => {
    Alert.alert(
      'Disconnect Device',
      'Are you sure you want to disconnect from this device?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Disconnect',
          style: 'destructive',
          onPress: () => {
            setConnections(prev => prev.filter(conn => conn.id !== connectionId));
          },
        },
      ]
    );
  };

  const openTunnelUrl = (url: string) => {
    Linking.openURL(url);
  };

  const renderConnection = (connection: TunnelConnection) => {
    const getStatusColor = () => {
      switch (connection.status) {
        case 'connected': return '#10b981';
        case 'connecting': return '#f59e0b';
        case 'disconnected': return '#ef4444';
        default: return '#6b7280';
      }
    };

    const getStatusText = () => {
      switch (connection.status) {
        case 'connected': return 'Connected';
        case 'connecting': return 'Connecting...';
        case 'disconnected': return 'Disconnected';
        default: return 'Unknown';
      }
    };

    return (
      <View key={connection.id} style={styles.connectionCard}>
        <View style={styles.connectionHeader}>
          <View style={styles.deviceInfo}>
            <Ionicons 
              name={connection.isP2P ? "wifi" : "cloud"} 
              size={24} 
              color="#7c3aed" 
            />
            <View style={styles.deviceText}>
              <Text style={styles.deviceName}>{connection.deviceName}</Text>
              <View style={styles.statusRow}>
                <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
                <Text style={styles.statusText}>{getStatusText()}</Text>
                {connection.status === 'connecting' && (
                  <ActivityIndicator size="small" color="#f59e0b" style={{ marginLeft: 8 }} />
                )}
              </View>
            </View>
          </View>
          
          <TouchableOpacity
            style={styles.disconnectButton}
            onPress={() => disconnectDevice(connection.id)}
          >
            <Ionicons name="close" size={20} color="#ef4444" />
          </TouchableOpacity>
        </View>

        <View style={styles.connectionDetails}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Backend:</Text>
            <View style={styles.backendBadge}>
              <Text style={styles.backendText}>{connection.backend.toUpperCase()}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Security:</Text>
            <View style={styles.securityBadge}>
              <Ionicons 
                name={connection.isSecure ? "shield-checkmark" : "shield-outline"} 
                size={14} 
                color={connection.isSecure ? "#10b981" : "#f59e0b"} 
              />
              <Text style={[styles.securityText, { 
                color: connection.isSecure ? "#10b981" : "#f59e0b" 
              }]}>
                {connection.isSecure ? "End-to-End Encrypted" : "Not Encrypted"}
              </Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Public URL:</Text>
            <TouchableOpacity 
              style={styles.urlButton}
              onPress={() => openTunnelUrl(connection.publicUrl)}
            >
              <Text style={styles.urlText} numberOfLines={1}>
                {connection.publicUrl}
              </Text>
              <Ionicons name="open-outline" size={14} color="#7c3aed" />
            </TouchableOpacity>
          </View>

          <Text style={styles.connectedTime}>
            Connected {Math.floor((Date.now() - connection.connectedAt.getTime()) / 60000)} minutes ago
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>🚀 Toke Tunnel</Text>
          <Text style={styles.subtitle}>
            Connect Everything to Everything with P2P tunneling
          </Text>
        </View>

        {/* Connection Cards */}
        {connections.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Active Connections</Text>
            {connections.map(renderConnection)}
          </View>
        )}

        {/* No Connections State */}
        {connections.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="link-outline" size={64} color="#374151" />
            <Text style={styles.emptyTitle}>No Connections</Text>
            <Text style={styles.emptySubtitle}>
              Scan a QR code from your VS Toke desktop to establish a secure P2P tunnel
            </Text>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionButton, isScanning && styles.actionButtonDisabled]}
            onPress={scanForDevices}
            disabled={isScanning}
          >
            <LinearGradient
              colors={['#7c3aed', '#a78bfa']}
              style={styles.actionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              {isScanning ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Ionicons name="qr-code" size={24} color="#ffffff" />
              )}
              <Text style={styles.actionButtonText}>
                {isScanning ? 'Scanning...' : 'Scan QR Code'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton}>
            <Ionicons name="add" size={20} color="#7c3aed" />
            <Text style={styles.secondaryButtonText}>Manual Connect</Text>
          </TouchableOpacity>
        </View>

        {/* Features List */}
        <View style={styles.features}>
          <Text style={styles.sectionTitle}>Tunnel Features</Text>
          
          <View style={styles.featureItem}>
            <Ionicons name="flash" size={20} color="#10b981" />
            <Text style={styles.featureText}>P2P WebRTC with sub-10ms latency</Text>
          </View>
          
          <View style={styles.featureItem}>
            <Ionicons name="shield-checkmark" size={20} color="#10b981" />
            <Text style={styles.featureText}>End-to-end encryption</Text>
          </View>
          
          <View style={styles.featureItem}>
            <Ionicons name="wifi" size={20} color="#10b981" />
            <Text style={styles.featureText}>Automatic NAT traversal</Text>
          </View>
          
          <View style={styles.featureItem}>
            <Ionicons name="refresh" size={20} color="#10b981" />
            <Text style={styles.featureText}>Auto-reconnect on network changes</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0e0e0e',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#9ca3af',
    lineHeight: 22,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 16,
  },
  connectionCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2e2e2e',
    marginBottom: 12,
  },
  connectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  deviceInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
  },
  deviceText: {
    marginLeft: 12,
    flex: 1,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 14,
    color: '#9ca3af',
  },
  disconnectButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#2e2e2e',
  },
  connectionDetails: {
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    color: '#9ca3af',
    flex: 1,
  },
  backendBadge: {
    backgroundColor: '#7c3aed',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  backendText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  securityText: {
    fontSize: 14,
    fontWeight: '500',
  },
  urlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 2,
  },
  urlText: {
    fontSize: 14,
    color: '#7c3aed',
    flex: 1,
  },
  connectedTime: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'right',
    marginTop: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 64,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 32,
  },
  actions: {
    gap: 12,
    marginBottom: 32,
  },
  actionButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionButtonDisabled: {
    opacity: 0.6,
  },
  actionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 12,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#7c3aed',
    gap: 8,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#7c3aed',
  },
  features: {
    gap: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  featureText: {
    fontSize: 16,
    color: '#e5e7eb',
  },
});