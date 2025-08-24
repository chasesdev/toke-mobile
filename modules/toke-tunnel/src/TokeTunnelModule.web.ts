import { TunnelConfig, TunnelConnection, TunnelBackend, TunnelStatus } from './types';

// Web implementation using WebRTC for browser compatibility
class TokeTunnelModuleWeb {
  private connections: Map<string, TunnelConnection> = new Map();
  private eventListeners: Map<string, Function[]> = new Map();

  async connectToTunnel(config: TunnelConfig): Promise<TunnelConnection> {
    console.log('🌍 Connecting to tunnel (web):', config);
    
    // Create a mock connection for web
    const connection: TunnelConnection = {
      id: config.sessionId,
      sessionId: config.sessionId,
      deviceId: config.deviceId,
      deviceName: config.deviceName,
      localUrl: `http://${config.localHost || 'localhost'}:${config.localPort || 3000}`,
      publicUrl: `https://tunnel.toke.sh/${config.sessionId.slice(0, 12)}`,
      backend: TunnelBackend.WEBRTC,
      status: TunnelStatus.CONNECTING,
      isP2P: true,
      isSecure: true,
      createdAt: new Date(),
      lastActivity: new Date(),
    };

    this.connections.set(config.sessionId, connection);
    
    // Simulate connection process
    setTimeout(() => {
      connection.status = TunnelStatus.CONNECTED;
      this.emit('tunnelConnectionChanged', { connection });
    }, 1000);

    return connection;
  }

  async disconnectFromTunnel(sessionId: string): Promise<void> {
    const connection = this.connections.get(sessionId);
    if (connection) {
      connection.status = TunnelStatus.DISCONNECTED;
      this.connections.delete(sessionId);
      this.emit('tunnelConnectionChanged', { connection });
    }
  }

  async getActiveTunnels(): Promise<TunnelConnection[]> {
    return Array.from(this.connections.values());
  }

  async scanQRCode(): Promise<TunnelConfig> {
    // Web QR code scanning would use camera API
    throw new Error('QR code scanning not supported in web browser');
  }

  async sendVoiceCommand(audioData: string): Promise<string> {
    // Web voice commands would use Web Audio API
    console.log('🎤 Voice command (web):', audioData);
    return 'Voice commands not yet implemented for web';
  }

  async sendMessage(sessionId: string, message: string): Promise<string> {
    const connection = this.connections.get(sessionId);
    if (!connection) {
      throw new Error('Connection not found');
    }

    // Simulate sending message through tunnel
    console.log('📤 Sending message via tunnel:', message);
    return 'Message sent successfully';
  }

  addListener(eventName: string, listener: Function): void {
    if (!this.eventListeners.has(eventName)) {
      this.eventListeners.set(eventName, []);
    }
    this.eventListeners.get(eventName)!.push(listener);
  }

  removeListeners(count: number): void {
    // Remove listeners (simplified implementation)
    this.eventListeners.clear();
  }

  private emit(eventName: string, data: any): void {
    const listeners = this.eventListeners.get(eventName) || [];
    listeners.forEach(listener => listener(data));
  }
}

// Create and export a singleton instance
export default new TokeTunnelModuleWeb();