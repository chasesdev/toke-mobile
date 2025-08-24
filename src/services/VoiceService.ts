import { Audio } from 'expo-av';
import { Platform } from 'react-native';

export interface VoiceCommand {
  id: string;
  text: string;
  confidence: number;
  timestamp: Date;
  action?: VoiceAction;
}

export interface VoiceAction {
  type: 'navigate' | 'ai_request' | 'file_operation' | 'git_command';
  data: any;
}

export class VoiceService {
  private isRecording = false;
  private recording: Audio.Recording | null = null;
  private isInitialized = false;

  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      // Request microphone permissions
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== 'granted') {
        throw new Error('Microphone permission not granted');
      }

      // Configure audio mode for recording
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      this.isInitialized = true;
    } catch (error) {
      throw new Error(`Voice service initialization failed: ${error}`);
    }
  }

  // 🎤 Start Voice Recording (HANDS-FREE DEVELOPMENT)
  async startRecording(): Promise<void> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    if (this.isRecording) {
      throw new Error('Already recording');
    }

    try {
      this.recording = new Audio.Recording();
      
      await this.recording.prepareToRecordAsync({
        android: {
          extension: '.m4a',
          outputFormat: Audio.RECORDING_OPTION_ANDROID_OUTPUT_FORMAT_MPEG_4,
          audioEncoder: Audio.RECORDING_OPTION_ANDROID_AUDIO_ENCODER_AAC,
          sampleRate: 44100,
          numberOfChannels: 2,
          bitRate: 128000,
        },
        ios: {
          extension: '.m4a',
          outputFormat: Audio.RECORDING_OPTION_IOS_OUTPUT_FORMAT_MPEG4AAC,
          audioQuality: Audio.RECORDING_OPTION_IOS_AUDIO_QUALITY_HIGH,
          sampleRate: 44100,
          numberOfChannels: 2,
          bitRate: 128000,
          linearPCMBitDepth: 16,
          linearPCMIsBigEndian: false,
          linearPCMIsFloat: false,
        },
        web: {
          mimeType: 'audio/webm',
          bitsPerSecond: 128000,
        },
      });

      await this.recording.startAsync();
      this.isRecording = true;
    } catch (error) {
      throw new Error(`Failed to start recording: ${error}`);
    }
  }

  // 🛑 Stop Recording and Process
  async stopRecording(): Promise<VoiceCommand> {
    if (!this.isRecording || !this.recording) {
      throw new Error('Not currently recording');
    }

    try {
      await this.recording.stopAndUnloadAsync();
      const uri = this.recording.getURI();
      this.isRecording = false;
      this.recording = null;

      if (!uri) {
        throw new Error('Failed to get recording URI');
      }

      // Process the audio file
      return await this.processAudioFile(uri);
    } catch (error) {
      throw new Error(`Failed to stop recording: ${error}`);
    }
  }

  // 🧠 Process Audio to Text and Commands
  private async processAudioFile(uri: string): Promise<VoiceCommand> {
    try {
      // Convert audio to base64 for processing
      const audioData = await this.audioFileToBase64(uri);
      
      // TODO: Integrate with speech recognition
      // Options:
      // 1. On-device: React Native Voice, Expo Speech
      // 2. Cloud: OpenAI Whisper, Google Speech-to-Text
      // 3. Desktop tunnel: Send to VS Toke for processing

      // For now, simulate processing
      const simulatedText = await this.simulateVoiceRecognition(audioData);
      
      const command: VoiceCommand = {
        id: Date.now().toString(),
        text: simulatedText,
        confidence: 0.95,
        timestamp: new Date(),
        action: this.parseVoiceCommand(simulatedText)
      };

      return command;
    } catch (error) {
      throw new Error(`Failed to process audio: ${error}`);
    }
  }

  // 🎯 Parse Voice Commands (NATURAL LANGUAGE)
  private parseVoiceCommand(text: string): VoiceAction | undefined {
    const lowerText = text.toLowerCase();

    // Navigation commands
    if (lowerText.includes('go to') || lowerText.includes('open')) {
      if (lowerText.includes('chat')) {
        return { type: 'navigate', data: { screen: 'chat' } };
      }
      if (lowerText.includes('tunnel')) {
        return { type: 'navigate', data: { screen: 'tunnel' } };
      }
      if (lowerText.includes('files')) {
        return { type: 'navigate', data: { screen: 'files' } };
      }
      if (lowerText.includes('settings')) {
        return { type: 'navigate', data: { screen: 'settings' } };
      }
    }

    // AI requests
    if (lowerText.includes('ask') || lowerText.includes('help me')) {
      const question = text.replace(/^(ask|help me with?)/i, '').trim();
      return { type: 'ai_request', data: { message: question } };
    }

    // File operations
    if (lowerText.includes('create file') || lowerText.includes('new file')) {
      const fileName = this.extractFileName(text);
      return { type: 'file_operation', data: { operation: 'create', fileName } };
    }

    // Git commands
    if (lowerText.includes('git') || lowerText.includes('commit') || lowerText.includes('push')) {
      return { type: 'git_command', data: { command: text } };
    }

    return undefined;
  }

  // 🎵 Voice Command Examples (POWERFUL DEVELOPER COMMANDS)
  getVoiceCommandExamples(): string[] {
    return [
      // Navigation
      "Go to tunnel",
      "Open files",
      "Show chat",
      
      // AI Requests
      "Ask how to implement WebRTC",
      "Help me debug this error",
      "Explain this code",
      
      // File Operations  
      "Create file components/Button.tsx",
      "Open package.json",
      "Show recent files",
      
      // Git Operations
      "Git status",
      "Commit changes",
      "Push to main",
      
      // Development
      "Run tests",
      "Start dev server", 
      "Deploy to staging",
      
      // Tunnel Commands
      "Connect to desktop",
      "Show tunnel status",
      "Scan QR code"
    ];
  }

  // Helper Methods
  private async audioFileToBase64(uri: string): Promise<string> {
    if (Platform.OS === 'web') {
      // Web implementation would use FileReader
      return 'base64-audio-data';
    } else {
      // Native implementation would read file
      return 'base64-audio-data';
    }
  }

  private async simulateVoiceRecognition(audioData: string): Promise<string> {
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Return a sample command for demonstration
    const sampleCommands = [
      "Go to tunnel",
      "Ask how to implement WebRTC",
      "Create file Button.tsx",
      "Git status",
      "Help me debug this error"
    ];
    
    return sampleCommands[Math.floor(Math.random() * sampleCommands.length)];
  }

  private extractFileName(text: string): string {
    const match = text.match(/(?:create|new)\s+file\s+([^\s]+)/i);
    return match ? match[1] : 'untitled.txt';
  }

  // Status Methods
  getIsRecording(): boolean {
    return this.isRecording;
  }

  async cleanup(): Promise<void> {
    if (this.isRecording && this.recording) {
      await this.recording.stopAndUnloadAsync();
      this.isRecording = false;
      this.recording = null;
    }
  }
}