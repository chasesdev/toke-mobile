import { useState, useEffect, useCallback } from 'react';
import { TunnelConnection, TunnelConfig, TunnelStatus } from '../../modules/toke-tunnel/src/types';
import * as TokeTunnel from '../../modules/toke-tunnel/src';

export function useTunnel() {
  const [connections, setConnections] = useState<TunnelConnection[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 🔗 Connect to Tunnel
  const connect = useCallback(async (config: TunnelConfig): Promise<TunnelConnection | null> => {
    setIsConnecting(true);
    setError(null);

    try {
      const connection = await TokeTunnel.connectToTunnel(config);
      
      setConnections(prev => {
        const existing = prev.find(c => c.sessionId === connection.sessionId);
        if (existing) {
          return prev.map(c => c.sessionId === connection.sessionId ? connection : c);
        }
        return [...prev, connection];
      });

      return connection;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Connection failed';
      setError(errorMessage);
      return null;
    } finally {
      setIsConnecting(false);
    }
  }, []);

  // 🚫 Disconnect from Tunnel
  const disconnect = useCallback(async (sessionId: string): Promise<void> => {
    try {
      await TokeTunnel.disconnectFromTunnel(sessionId);
      
      setConnections(prev => prev.filter(c => c.sessionId !== sessionId));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Disconnect failed';
      setError(errorMessage);
    }
  }, []);

  // 📱 Scan QR Code for Connection
  const scanQRCode = useCallback(async (): Promise<TunnelConfig | null> => {
    setIsScanning(true);
    setError(null);

    try {
      const config = await TokeTunnel.scanQRCode();
      return config;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'QR scan failed';
      setError(errorMessage);
      return null;
    } finally {
      setIsScanning(false);
    }
  }, []);

  // 📤 Send Message through Tunnel
  const sendMessage = useCallback(async (sessionId: string, message: string): Promise<string | null> => {
    try {
      const response = await TokeTunnel.sendMessage(sessionId, message);
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Message send failed';
      setError(errorMessage);
      return null;
    }
  }, []);

  // 🎤 Send Voice Command
  const sendVoiceCommand = useCallback(async (audioData: string): Promise<string | null> => {
    try {
      const response = await TokeTunnel.sendVoiceCommand(audioData);
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Voice command failed';
      setError(errorMessage);
      return null;
    }
  }, []);

  // 🔍 Get Active Connections
  const refreshConnections = useCallback(async (): Promise<void> => {
    try {
      const activeConnections = await TokeTunnel.getActiveTunnels();
      setConnections(activeConnections);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to refresh connections';
      setError(errorMessage);
    }
  }, []);

  // 📊 Connection Statistics
  const getConnectionStats = useCallback(() => {
    const stats = {
      total: connections.length,
      connected: connections.filter(c => c.status === TunnelStatus.CONNECTED).length,
      p2p: connections.filter(c => c.isP2P).length,
      secure: connections.filter(c => c.isSecure).length,
    };

    return stats;
  }, [connections]);

  // 🎯 Get Best Connection (P2P preferred)
  const getBestConnection = useCallback((): TunnelConnection | null => {
    const connected = connections.filter(c => c.status === TunnelStatus.CONNECTED);
    
    if (connected.length === 0) {return null;}

    // Prefer P2P connections
    const p2pConnections = connected.filter(c => c.isP2P);
    if (p2pConnections.length > 0) {
      return p2pConnections[0];
    }

    // Return any connected tunnel
    return connected[0];
  }, [connections]);

  // Load initial connections on mount
  useEffect(() => {
    refreshConnections();
  }, [refreshConnections]);

  // Set up connection event listeners
  useEffect(() => {
    const handleConnectionChange = (event: any) => {
      const { connection } = event;
      setConnections(prev => {
        const existing = prev.find(c => c.sessionId === connection.sessionId);
        if (existing) {
          return prev.map(c => c.sessionId === connection.sessionId ? connection : c);
        }
        return [...prev, connection];
      });
    };

    // TODO: Add native event listeners when implementing tunnel events
    // TokeTunnel.addListener('tunnelConnectionChanged', handleConnectionChange);
    
    return () => {
      // TokeTunnel.removeListeners(1);
    };
  }, []);

  return {
    // State
    connections,
    isScanning,
    isConnecting,
    error,
    
    // Actions
    connect,
    disconnect,
    scanQRCode,
    sendMessage,
    sendVoiceCommand,
    refreshConnections,
    
    // Utilities
    getConnectionStats,
    getBestConnection,
    
    // Helpers
    clearError: () => setError(null),
  };
}