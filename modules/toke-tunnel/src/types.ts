import type { ViewStyle } from 'react-native';

export interface TunnelConfig {
  sessionId: string;
  deviceId: string;
  deviceName: string;
  localPort?: number;
  localHost?: string;
  relayUrl?: string;
  enableP2P?: boolean;
  enableE2E?: boolean;
  stunServers?: string[];
  turnServers?: string[];
  authToken?: string;
}

export interface TunnelConnection {
  id: string;
  sessionId: string;
  deviceId: string;
  deviceName: string;
  localUrl: string;
  publicUrl: string;
  backend: TunnelBackend;
  status: TunnelStatus;
  isP2P: boolean;
  isSecure: boolean;
  createdAt: Date;
  lastActivity: Date;
}

export enum TunnelBackend {
  WEBRTC = 'webrtc',
  RELAY = 'relay',
  MOCK = 'mock',
}

export enum TunnelStatus {
  CONNECTING = 'connecting',
  CONNECTED = 'connected',
  DISCONNECTING = 'disconnecting',
  DISCONNECTED = 'disconnected',
  ERROR = 'error',
}

export interface TunnelConnectionEvent {
  connection: TunnelConnection;
}

export interface TunnelStatusEvent {
  sessionId: string;
  status: TunnelStatus;
  error?: string;
}

export interface TokeTunnelViewProps {
  name: string;
  style?: ViewStyle;
}