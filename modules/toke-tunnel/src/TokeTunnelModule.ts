import { NativeModule, requireNativeModule } from 'expo-modules-core';
import { TunnelConfig, TunnelConnection } from './types';

// Define the native module interface
interface TokeTunnelModuleInterface extends NativeModule {
  // Connection management
  connectToTunnel(config: TunnelConfig): Promise<TunnelConnection>;
  disconnectFromTunnel(sessionId: string): Promise<void>;
  getActiveTunnels(): Promise<TunnelConnection[]>;
  
  // QR Code scanning for device pairing
  scanQRCode(): Promise<TunnelConfig>;
  
  // Voice commands
  sendVoiceCommand(audioData: string): Promise<string>;
  
  // Messaging
  sendMessage(sessionId: string, message: string): Promise<string>;
  
  // Native events
  addListener(eventName: string): void;
  removeListeners(count: number): void;
}

// Get the native module. On web, it will be resolved to TokeTunnelModule.web.ts
const TokeTunnelModule = requireNativeModule<TokeTunnelModuleInterface>('TokeTunnel');

export default TokeTunnelModule;