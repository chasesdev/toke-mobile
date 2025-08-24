import { useState, useEffect, useCallback } from 'react';
import { AIService, AIMessage, AIResponse } from '../services/AIService';
import { TunnelConnection } from '../../modules/toke-tunnel/src/types';

export function useAI() {
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aiService] = useState(() => new AIService());

  // 🚀 Send Message with Smart Routing
  const sendMessage = useCallback(async (message: string): Promise<AIResponse | null> => {
    if (!message.trim()) {return null;}

    // Add user message immediately
    const userMessage: AIMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: message.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await aiService.sendMessage(message.trim());
      
      // Add AI response
      setMessages(prev => [...prev, response.message]);
      
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError(errorMessage);
      
      // Add error message
      const errorAIMessage: AIMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: `Sorry, I encountered an error: ${errorMessage}`,
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, errorAIMessage]);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [aiService]);

  // 🔗 Update Connection for Desktop Routing  
  const setConnection = useCallback((connection: TunnelConnection | null) => {
    aiService.setConnection(connection);
  }, [aiService]);

  // 🧹 Clear Conversation
  const clearMessages = useCallback(() => {
    setMessages([]);
    aiService.clearHistory();
    setError(null);
  }, [aiService]);

  // 💾 Load Initial System Message
  useEffect(() => {
    const systemMessage: AIMessage = {
      id: 'system-welcome',
      role: 'system',
      content: '🚀 Welcome to Toke AI! I can help you with development tasks. Connect to your desktop for the most powerful AI models, or use me offline with on-device intelligence.',
      timestamp: new Date(),
    };
    
    setMessages([systemMessage]);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    setConnection,
    clearMessages,
    // Expose service methods
    getMessageHistory: aiService.getMessageHistory.bind(aiService),
  };
}