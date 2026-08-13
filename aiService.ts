// aiService.ts - Universal AI Model Adapter & Provider Abstraction
import { GoogleGenAI } from "@google/genai";
import { NVK_LIBRARY, GeminiService } from "./geminiService";
import { GroundedResponse, GroundingCitation } from "./types";

export type AIProvider = 'gemini' | 'openai' | 'ollama' | 'anthropic' | 'custom' | 'offline';

export interface AIModelConfig {
  provider: AIProvider;
  modelName: string;
  apiKey: string;
  baseUrl: string;
}

export interface ModelPreset {
  name: string;
  id: string;
  desc: string;
}

export const POPULAR_MODELS: Record<AIProvider, ModelPreset[]> = {
  gemini: [
    { name: 'Gemini 2.5 Flash', id: 'gemini-2.5-flash', desc: 'Ultra-fast, high intelligence multimodal model' },
    { name: 'Gemini 2.5 Pro', id: 'gemini-2.5-pro', desc: 'Complex reasoning & deep code synthesis' },
    { name: 'Gemini 2.0 Flash Exp', id: 'gemini-2.0-flash-exp', desc: 'Experimental speed tier' },
    { name: 'Gemini 1.5 Flash', id: 'gemini-1.5-flash', desc: 'Lightweight stable model' },
  ],
  openai: [
    { name: 'GPT-4o', id: 'gpt-4o', desc: 'Flagship OpenAI model' },
    { name: 'GPT-4o Mini', id: 'gpt-4o-mini', desc: 'Fast, lightweight OpenAI model' },
    { name: 'DeepSeek V3 (OpenAI Format)', id: 'deepseek-chat', desc: 'DeepSeek AI via API endpoint' },
    { name: 'Groq Llama 3.3 70B', id: 'llama-3.3-70b-versatile', desc: 'Groq ultra-fast inference API' },
  ],
  ollama: [
    { name: 'Llama 3.2 (Local Ollama)', id: 'llama3.2', desc: 'Meta open model running locally' },
    { name: 'DeepSeek R1 (Local Ollama)', id: 'deepseek-r1', desc: 'Reasoning model via Ollama' },
    { name: 'Mistral 7B (Local Ollama)', id: 'mistral', desc: 'Fast local reasoning engine' },
    { name: 'Qwen 2.5 (Local Ollama)', id: 'qwen2.5', desc: 'Alibaba Qwen local model' },
  ],
  anthropic: [
    { name: 'Claude 3.5 Sonnet', id: 'claude-3-5-sonnet-latest', desc: 'High coding & reasoning capability' },
    { name: 'Claude 3.5 Haiku', id: 'claude-3-5-haiku-latest', desc: 'Lightning fast Claude tier' },
  ],
  custom: [
    { name: 'Custom OpenAI-Compatible API', id: 'custom-model', desc: 'LM Studio, vLLM, LocalAI, or custom proxy' },
  ],
  offline: [
    { name: 'NVK Sovereign Core Engine', id: 'sovereign-offline-v4', desc: 'Embedded local knowledge base (No API key required)' },
  ],
};

const DEFAULT_CONFIG: AIModelConfig = {
  provider: 'gemini',
  modelName: 'gemini-2.5-flash',
  apiKey: '',
  baseUrl: '',
};

class AIServiceManager {
  private config: AIModelConfig;
  private listeners: Array<(config: AIModelConfig) => void> = [];

  constructor() {
    this.config = this.loadConfig();
  }

  private loadConfig(): AIModelConfig {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('NEXUS_AI_CONFIG') : null;
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          provider: parsed.provider || DEFAULT_CONFIG.provider,
          modelName: parsed.modelName || DEFAULT_CONFIG.modelName,
          apiKey: parsed.apiKey ?? DEFAULT_CONFIG.apiKey,
          baseUrl: parsed.baseUrl ?? DEFAULT_CONFIG.baseUrl,
        };
      } catch (e) {
        console.warn('Failed to parse stored AI config, using defaults');
      }
    }

    // Fallback to environment variables
    const envApiKey = 
      (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) || 
      (typeof process !== 'undefined' && process.env?.API_KEY) || 
      (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_AI_API_KEY) || 
      '';

    const envProvider = ((typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_AI_PROVIDER) || 'gemini') as AIProvider;
    const envModel = (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_MODEL_NAME) || 'gemini-2.5-flash';
    const envBaseUrl = (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_AI_BASE_URL) || '';

    return {
      provider: envProvider,
      modelName: envModel,
      apiKey: envApiKey,
      baseUrl: envBaseUrl,
    };
  }

  public getConfig(): AIModelConfig {
    return { ...this.config };
  }

  public setConfig(newConfig: Partial<AIModelConfig>): void {
    this.config = { ...this.config, ...newConfig };
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('NEXUS_AI_CONFIG', JSON.stringify(this.config));
    }
    this.listeners.forEach(cb => cb(this.config));
  }

  public subscribe(callback: (config: AIModelConfig) => void): () => void {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  public getActiveApiKey(): string {
    if (this.config.apiKey && this.config.apiKey.trim().length > 0) {
      return this.config.apiKey.trim();
    }
    // Check environment fallbacks
    return (
      (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) ||
      (typeof process !== 'undefined' && process.env?.API_KEY) ||
      (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_AI_API_KEY) ||
      ''
    );
  }

  public async generateText(
    prompt: string,
    systemPrompt?: string,
    history: { role: 'user' | 'model'; text: string }[] = []
  ): Promise<string> {
    const config = this.config;

    if (config.provider === 'offline') {
      return GeminiService.generateDialogue(
        { name: 'SOVEREIGN-CORE', role: 'Offline Intelligence', personality: 'Axiomatic', expertise: [], division: 'CORE' },
        prompt,
        history
      );
    }

    try {
      if (config.provider === 'gemini') {
        const apiKey = this.getActiveApiKey();
        if (!apiKey) {
          console.warn('[AI Service] No Gemini API key found. Falling back to offline sovereign knowledge engine.');
          return GeminiService.generateDialogue(
            { name: 'GEMINI-OFFLINE', role: 'Fallback Core', personality: 'Autonomous', expertise: [], division: 'CORE' },
            prompt,
            history
          );
        }

        const ai = new GoogleGenAI({ apiKey });
        const contents = history.length > 0 
          ? [...history.map(h => `${h.role === 'user' ? 'User' : 'Assistant'}: ${h.text}`), `User: ${prompt}`].join('\n\n')
          : prompt;

        const response = await ai.models.generateContent({
          model: config.modelName || 'gemini-2.5-flash',
          contents,
          config: systemPrompt ? { systemInstruction: systemPrompt } : undefined,
        });

        if (response.text) {
          return response.text;
        }
      }

      if (config.provider === 'openai' || config.provider === 'ollama' || config.provider === 'custom') {
        const apiKey = this.getActiveApiKey();
        let baseUrl = config.baseUrl.trim();

        if (!baseUrl) {
          if (config.provider === 'ollama') {
            baseUrl = 'http://localhost:11434/v1';
          } else if (config.provider === 'openai') {
            baseUrl = 'https://api.openai.com/v1';
          } else {
            baseUrl = 'http://localhost:1234/v1'; // LM Studio default
          }
        }

        // Clean up endpoint URL
        baseUrl = baseUrl.replace(/\/+$/, '');
        const endpoint = baseUrl.endsWith('/chat/completions') ? baseUrl : `${baseUrl}/chat/completions`;

        const messages: Array<{ role: string; content: string }> = [];
        if (systemPrompt) {
          messages.push({ role: 'system', content: systemPrompt });
        }
        history.forEach(h => {
          messages.push({
            role: h.role === 'user' ? 'user' : 'assistant',
            content: h.text,
          });
        });
        messages.push({ role: 'user', content: prompt });

        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
        };
        if (apiKey) {
          headers['Authorization'] = `Bearer ${apiKey}`;
        }

        const res = await fetch(endpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            model: config.modelName || 'gpt-4o-mini',
            messages,
            temperature: 0.7,
          }),
        });

        if (!res.ok) {
          const errText = await res.text();
          throw new Error(`API Error (${res.status}): ${errText.substring(0, 150)}`);
        }

        const data = await res.json();
        const content = data.choices?.[0]?.message?.content;
        if (content) return content;
      }

      if (config.provider === 'anthropic') {
        const apiKey = this.getActiveApiKey();
        if (!apiKey) {
          throw new Error('Anthropic API Key required.');
        }

        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
            'content-type': 'application/json',
            'dangerously-allow-browser': 'true',
          },
          body: JSON.stringify({
            model: config.modelName || 'claude-3-5-sonnet-latest',
            max_tokens: 1024,
            system: systemPrompt,
            messages: [{ role: 'user', content: prompt }],
          }),
        });

        if (!res.ok) {
          const errText = await res.text();
          throw new Error(`Anthropic Error (${res.status}): ${errText.substring(0, 150)}`);
        }

        const data = await res.json();
        const text = data.content?.[0]?.text;
        if (text) return text;
      }
    } catch (err: any) {
      console.warn(`[AI Service Provider Failure: ${config.provider} (${config.modelName})]`, err?.message || err);
      // Fallback seamlessly to Sovereign offline synthesis
      return `[OFFLINE FALLBACK // ${config.provider.toUpperCase()} DEGRADED]\n${await GeminiService.generateDialogue(
        { name: 'SOVEREIGN-CORE', role: 'Fallback Engine', personality: 'Resilient', expertise: [], division: 'CORE' },
        prompt,
        history
      )}`;
    }

    // Default offline fallback
    return GeminiService.generateDialogue(
      { name: 'SOVEREIGN-CORE', role: 'Fallback Engine', personality: 'Resilient', expertise: [], division: 'CORE' },
      prompt,
      history
    );
  }

  public async groundedResearch(query: string, sources: string[] = []): Promise<GroundedResponse> {
    const config = this.config;
    const searchResults = GeminiService.searchLibrary(query);
    const bestMatches = searchResults.slice(0, 3);

    const citations: GroundingCitation[] = bestMatches.map(match => ({
      text: match.doc.title,
      sourceUrl: `local://archive/${match.doc.id}`,
      title: match.doc.title,
    }));

    if (config.provider === 'offline') {
      return GeminiService.groundedResearch(
        { name: 'VEGA-RESEARCH', role: 'Archivist', personality: 'Analytical', expertise: ['Research'], division: 'SYNTHESIS' },
        query,
        sources
      );
    }

    try {
      const systemInstruction = `You are an AI research synthesis engine. Analyze the query using both local knowledge and model insights. Present grounded findings concisely.`;
      const prompt = `Query: "${query}"\nLocal Knowledge Context:\n${bestMatches.map(m => `- ${m.doc.title}: ${m.doc.content}`).join('\n')}\nProvide a structured research synthesis.`;

      const responseText = await this.generateText(prompt, systemInstruction);
      return {
        text: responseText,
        citations,
      };
    } catch (e) {
      return GeminiService.groundedResearch(
        { name: 'VEGA-RESEARCH', role: 'Archivist', personality: 'Analytical', expertise: ['Research'], division: 'SYNTHESIS' },
        query,
        sources
      );
    }
  }

  public async testConnection(): Promise<{ success: boolean; message: string }> {
    const config = this.config;

    if (config.provider === 'offline') {
      return { success: true, message: 'Offline Sovereign Knowledge Engine ready (100% deterministic local).' };
    }

    try {
      const testPrompt = 'Respond with "PONG" if operational.';
      const res = await this.generateText(testPrompt, 'You are testing API connectivity.');
      if (res && res.length > 0 && !res.includes('OFFLINE FALLBACK')) {
        return { success: true, message: `Connected to ${config.provider.toUpperCase()} [${config.modelName}] successfully!` };
      } else {
        return { success: false, message: `Connection test received fallback response. Check your API key or base URL.` };
      }
    } catch (err: any) {
      return { success: false, message: `Connection failed: ${err?.message || String(err)}` };
    }
  }
}

export const aiService = new AIServiceManager();
