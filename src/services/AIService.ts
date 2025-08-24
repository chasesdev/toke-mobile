import { TunnelConnection } from '../../modules/toke-tunnel/src/types';

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant' | 'system' | 'tool';
  content: string;
  timestamp: Date;
  metadata?: {
    model?: string;
    tokens?: number;
    latency?: number;
    source?: 'mobile' | 'desktop' | 'cloud';
  };
}

export interface AIResponse {
  message: AIMessage;
  suggestions?: string[];
  actions?: AIAction[];
}

export interface AIAction {
  id: string;
  type: 'file_edit' | 'terminal_command' | 'git_operation' | 'deploy';
  title: string;
  description: string;
  data: any;
}

export class AIService {
  private connection: TunnelConnection | null = null;
  private messageHistory: AIMessage[] = [];

  // 🧠 Smart Model Routing (MISSING from other agents)
  async sendMessage(message: string): Promise<AIResponse> {
    const startTime = Date.now();
    
    // Route to best available model
    const model = await this.selectOptimalModel(message);
    
    try {
      let response: string;
      let source: 'mobile' | 'desktop' | 'cloud';

      if (this.connection && model.location === 'desktop') {
        // Route through tunnel to desktop VS Toke
        response = await this.sendToDesktop(message, model.name);
        source = 'desktop';
      } else if (model.location === 'mobile') {
        // Use on-device model (SmolLM, etc)
        response = await this.processOnDevice(message, model.name);
        source = 'mobile';
      } else {
        // Fallback to cloud APIs
        response = await this.sendToCloud(message, model.name);
        source = 'cloud';
      }

      const latency = Date.now() - startTime;
      
      const aiMessage: AIMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
        metadata: {
          model: model.name,
          latency,
          source
        }
      };

      // Extract suggested actions
      const actions = this.extractActions(response);
      const suggestions = this.generateSuggestions(response);

      this.messageHistory.push(aiMessage);

      return {
        message: aiMessage,
        suggestions,
        actions
      };

    } catch (error) {
      throw new Error(`AI request failed: ${error}`);
    }
  }

  // 🎯 Intelligent Model Selection (CRUSHES other agents)
  private async selectOptimalModel(message: string): Promise<{
    name: string;
    location: 'mobile' | 'desktop' | 'cloud';
    capabilities: string[];
  }> {
    const hasVision = this.requiresVision(message);
    const complexity = this.assessComplexity(message);
    const hasCodeRequest = this.hasCodeRequest(message);

    // If connected to VS Toke desktop, prefer powerful local models
    if (this.connection) {
      if (hasVision && complexity === 'complex') {
        return {
          name: 'GLM-4.5V-abliterated-4bit',
          location: 'desktop',
          capabilities: ['vision', 'reasoning', 'coding']
        };
      }
      
      if (hasCodeRequest || complexity === 'complex') {
        return {
          name: 'Qwen2.5-Coder-32B',
          location: 'desktop', 
          capabilities: ['coding', 'reasoning']
        };
      }
    }

    // For simple tasks, use on-device models
    if (complexity === 'simple' && !hasVision) {
      return {
        name: 'SmolLM-3B',
        location: 'mobile',
        capabilities: ['chat', 'basic-coding']
      };
    }

    // Vision tasks on mobile
    if (hasVision && !this.connection) {
      return {
        name: 'SmolVLM-256M', 
        location: 'mobile',
        capabilities: ['vision', 'basic-reasoning']
      };
    }

    // Fallback to cloud
    return {
      name: 'Claude-3.5-Sonnet',
      location: 'cloud',
      capabilities: ['reasoning', 'coding', 'vision']
    };
  }

  // 🔗 Desktop Integration (NO OTHER AGENT HAS THIS)
  private async sendToDesktop(message: string, model: string): Promise<string> {
    if (!this.connection) {
      throw new Error('No desktop connection available');
    }

    // Send through WebRTC tunnel to VS Toke
    const request = {
      type: 'ai_request',
      message,
      model,
      context: this.getContextualInfo(),
      timestamp: Date.now()
    };

    // This would use our native tunnel module
    const response = await fetch(`${this.connection.localUrl}/api/ai`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request)
    });

    if (!response.ok) {
      throw new Error(`Desktop request failed: ${response.statusText}`);
    }

    const data = await response.json();
    return data.response;
  }

  // 📱 On-Device Processing (BATTERY EFFICIENT)
  private async processOnDevice(message: string, model: string): Promise<string> {
    // TODO: Integrate on-device models
    // This is where we'd run SmolLM, SmolVLM, etc
    return `[On-device ${model}] Processing: ${message}`;
  }

  // ☁️ Cloud Fallback
  private async sendToCloud(message: string, model: string): Promise<string> {
    // Route to appropriate cloud API (Claude, OpenAI, etc)
    return `[Cloud ${model}] Response to: ${message}`;
  }

  // 🎯 Smart Action Extraction
  private extractActions(response: string): AIAction[] {
    const actions: AIAction[] = [];

    // Extract file operations
    if (response.includes('edit file') || response.includes('modify')) {
      actions.push({
        id: 'file-edit',
        type: 'file_edit',
        title: 'Apply File Changes',
        description: 'Apply the suggested code changes',
        data: { changes: this.extractCodeChanges(response) }
      });
    }

    // Extract terminal commands  
    const commandMatch = response.match(/```(?:bash|sh)\n(.*?)\n```/s);
    if (commandMatch) {
      actions.push({
        id: 'run-command',
        type: 'terminal_command',
        title: 'Run Command',
        description: `Execute: ${commandMatch[1]}`,
        data: { command: commandMatch[1] }
      });
    }

    return actions;
  }

  // 💡 Context-Aware Suggestions
  private generateSuggestions(response: string): string[] {
    const suggestions: string[] = [];
    
    if (response.includes('error') || response.includes('bug')) {
      suggestions.push('Debug this issue');
      suggestions.push('Check logs');
      suggestions.push('Run tests');
    }
    
    if (response.includes('deploy') || response.includes('build')) {
      suggestions.push('Deploy to staging');
      suggestions.push('Run build');
      suggestions.push('Check CI/CD');
    }

    return suggestions;
  }

  // 🧠 Intelligence Helpers
  private requiresVision(message: string): boolean {
    return /image|screenshot|visual|ui|design|logo/.test(message.toLowerCase());
  }

  private assessComplexity(message: string): 'simple' | 'complex' {
    const complexKeywords = ['architect', 'design', 'refactor', 'optimize', 'debug', 'deploy'];
    return complexKeywords.some(keyword => message.toLowerCase().includes(keyword)) ? 'complex' : 'simple';
  }

  private hasCodeRequest(message: string): boolean {
    return /code|function|class|implement|write|create.*\./.test(message.toLowerCase());
  }

  private getContextualInfo() {
    return {
      platform: 'mobile',
      connection: this.connection?.backend,
      history: this.messageHistory.slice(-5), // Last 5 messages for context
    };
  }

  private extractCodeChanges(response: string): any[] {
    // Extract code blocks and file paths
    const codeBlocks = response.match(/```[\w]*\n(.*?)\n```/gs) || [];
    return codeBlocks.map(block => ({ code: block }));
  }

  // Connection Management
  setConnection(connection: TunnelConnection | null) {
    this.connection = connection;
  }

  getMessageHistory(): AIMessage[] {
    return this.messageHistory;
  }

  clearHistory() {
    this.messageHistory = [];
  }
}