import { NativeModulesProxy } from 'expo-modules-core';

// Import the native module. On web, it will be resolved to TokeTunnelModule.web.ts
// and on native platforms to TokeTunnelModule.ts
import TokeTunnelModule from './TokeTunnelModule';
import TokeTunnelView from './TokeTunnelView';
import {
  TunnelConnectionEvent,
  TunnelStatusEvent,
  TokeTunnelViewProps,
  TunnelConfig,
  TunnelConnection,
  TunnelBackend,
  TunnelStatus,
} from './types';

export async function connectToTunnel(config: TunnelConfig): Promise<TunnelConnection> {
  return await TokeTunnelModule.connectToTunnel(config);
}

export async function disconnectFromTunnel(sessionId: string): Promise<void> {
  return await TokeTunnelModule.disconnectFromTunnel(sessionId);
}

export async function getActiveTunnels(): Promise<TunnelConnection[]> {
  return await TokeTunnelModule.getActiveTunnels();
}

export async function scanQRCode(): Promise<TunnelConfig> {
  return await TokeTunnelModule.scanQRCode();
}

export async function sendVoiceCommand(audioData: string): Promise<string> {
  return await TokeTunnelModule.sendVoiceCommand(audioData);
}

export async function sendMessage(sessionId: string, message: string): Promise<string> {
  return await TokeTunnelModule.sendMessage(sessionId, message);
}

export {
  TokeTunnelView,
  TunnelConnectionEvent,
  TunnelStatusEvent,
  TokeTunnelViewProps,
  TunnelConfig,
  TunnelConnection,
  TunnelBackend,
  TunnelStatus,
};

export default TokeTunnelModule;