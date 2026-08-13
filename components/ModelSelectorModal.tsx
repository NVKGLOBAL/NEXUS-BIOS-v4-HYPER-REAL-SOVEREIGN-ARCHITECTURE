// components/ModelSelectorModal.tsx - Interactive AI Model Configuration & Model Swapper
import React, { useState, useEffect } from 'react';
import { Cpu, Key, Globe, CheckCircle, AlertTriangle, RefreshCw, X, Sparkles, Server, ShieldCheck, Terminal, Layers } from 'lucide-react';
import { aiService, AIProvider, AIModelConfig, POPULAR_MODELS } from '../aiService';

interface ModelSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ModelSelectorModal: React.FC<ModelSelectorModalProps> = ({ isOpen, onClose }) => {
  const [config, setConfig] = useState<AIModelConfig>(aiService.getConfig());
  const [customModelInput, setCustomModelInput] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [testResult, setTestResult] = useState<{ testing: boolean; success?: boolean; message?: string }>({ testing: false });
  const [activeTab, setActiveTab] = useState<'CONFIG' | 'GITHUB_GUIDE'>('CONFIG');

  useEffect(() => {
    if (isOpen) {
      const current = aiService.getConfig();
      setConfig(current);
      setTestResult({ testing: false });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleProviderChange = (provider: AIProvider) => {
    const presets = POPULAR_MODELS[provider] || [];
    const defaultModel = presets[0]?.id || 'custom-model';
    let defaultUrl = config.baseUrl;

    if (provider === 'ollama') defaultUrl = 'http://localhost:11434/v1';
    else if (provider === 'openai') defaultUrl = 'https://api.openai.com/v1';
    else if (provider === 'custom') defaultUrl = 'http://localhost:1234/v1';

    setConfig({
      ...config,
      provider,
      modelName: defaultModel,
      baseUrl: defaultUrl,
    });
    setTestResult({ testing: false });
  };

  const handleModelSelect = (modelId: string) => {
    setConfig(prev => ({ ...prev, modelName: modelId }));
    setTestResult({ testing: false });
  };

  const handleTestConnection = async () => {
    setTestResult({ testing: true });
    // Apply temporarily for test
    aiService.setConfig(config);
    const res = await aiService.testConnection();
    setTestResult({ testing: false, success: res.success, message: res.message });
  };

  const handleSave = () => {
    const finalConfig = {
      ...config,
      modelName: customModelInput.trim() ? customModelInput.trim() : config.modelName,
    };
    aiService.setConfig(finalConfig);
    onClose();
  };

  const currentPresets = POPULAR_MODELS[config.provider] || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-cyan-500/30 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
                Sovereign AI Engine Configuration
                <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 font-mono">
                  Multi-Model Adapter
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Swap models dynamically across Gemini, OpenAI, Ollama, Claude, or custom APIs.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Sub-Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950/40 px-4">
          <button
            onClick={() => setActiveTab('CONFIG')}
            className={`py-2 px-4 text-xs font-semibold border-b-2 transition flex items-center gap-2 ${
              activeTab === 'CONFIG'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> Model & Provider Settings
          </button>
          <button
            onClick={() => setActiveTab('GITHUB_GUIDE')}
            className={`py-2 px-4 text-xs font-semibold border-b-2 transition flex items-center gap-2 ${
              activeTab === 'GITHUB_GUIDE'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" /> GitHub & Deployment Setup (.env)
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-5 text-sm">
          {activeTab === 'CONFIG' ? (
            <>
              {/* Provider Selection */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  1. Select AI Model Provider
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'gemini', label: 'Google Gemini', icon: '✨' },
                      { id: 'openai', label: 'OpenAI / Compatible', icon: '⚡' },
                      { id: 'ollama', label: 'Ollama (Local LLM)', icon: '🦙' },
                      { id: 'anthropic', label: 'Anthropic Claude', icon: '🧠' },
                      { id: 'custom', label: 'Custom HTTP Endpoint', icon: '🌐' },
                      { id: 'offline', label: 'Offline Engine', icon: '🛡️' },
                    ] as const
                  ).map(prov => (
                    <button
                      key={prov.id}
                      onClick={() => handleProviderChange(prov.id)}
                      className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs font-medium transition text-left ${
                        config.provider === prov.id
                          ? 'border-cyan-500 bg-cyan-950/40 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.15)]'
                          : 'border-slate-800 bg-slate-950/50 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <span className="text-base">{prov.icon}</span>
                      <span>{prov.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Model Preset Selection */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  2. Choose Model Architecture
                </label>
                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  {currentPresets.map(m => (
                    <div
                      key={m.id}
                      onClick={() => {
                        handleModelSelect(m.id);
                        setCustomModelInput('');
                      }}
                      className={`p-2.5 rounded-lg border cursor-pointer transition flex items-center justify-between ${
                        config.modelName === m.id && !customModelInput
                          ? 'border-cyan-500/60 bg-cyan-950/30 text-slate-100'
                          : 'border-slate-800/80 bg-slate-950/30 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-semibold flex items-center gap-2">
                          {m.name}
                          <span className="text-[10px] font-mono text-slate-500">({m.id})</span>
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{m.desc}</div>
                      </div>
                      {config.modelName === m.id && !customModelInput && (
                        <CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                      )}
                    </div>
                  ))}
                </div>

                {/* Custom Model Input Override */}
                <div className="mt-3">
                  <label className="block text-[11px] text-slate-400 mb-1">
                    Or specify custom model ID (e.g. <span className="font-mono text-cyan-400">deepseek-r1:14b</span>, <span className="font-mono text-cyan-400">mistral-large-latest</span>):
                  </label>
                  <input
                    type="text"
                    value={customModelInput}
                    onChange={e => {
                      setCustomModelInput(e.target.value);
                      if (e.target.value.trim()) {
                        setConfig(prev => ({ ...prev, modelName: e.target.value.trim() }));
                      }
                    }}
                    placeholder="Enter custom model string..."
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>
              </div>

              {/* API Key Field */}
              {config.provider !== 'offline' && config.provider !== 'ollama' && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <Key className="w-3.5 h-3.5 text-cyan-400" />
                      3. API Key
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowApiKey(!showApiKey)}
                      className="text-[11px] text-cyan-400 hover:underline"
                    >
                      {showApiKey ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  <input
                    type={showApiKey ? 'text' : 'password'}
                    value={config.apiKey}
                    onChange={e => setConfig({ ...config, apiKey: e.target.value })}
                    placeholder={
                      config.provider === 'gemini'
                        ? 'AIzaSy... (Leaves empty to use process.env.GEMINI_API_KEY)'
                        : 'sk-...'
                    }
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">
                    API keys stored locally in browser session storage or loaded via <code className="text-slate-400">.env</code>.
                  </p>
                </div>
              )}

              {/* Base URL Field for Ollama or Custom */}
              {(config.provider === 'ollama' || config.provider === 'custom' || config.provider === 'openai') && (
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-cyan-400" />
                    Endpoint Base URL
                  </label>
                  <input
                    type="text"
                    value={config.baseUrl}
                    onChange={e => setConfig({ ...config, baseUrl: e.target.value })}
                    placeholder={
                      config.provider === 'ollama'
                        ? 'http://localhost:11434/v1'
                        : config.provider === 'openai'
                        ? 'https://api.openai.com/v1'
                        : 'http://localhost:1234/v1'
                    }
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">
                    Specify base URL endpoint for local proxies, Ollama, vLLM, or LM Studio.
                  </p>
                </div>
              )}

              {/* Connection Test Output */}
              {testResult.message && (
                <div
                  className={`p-3 rounded-lg border text-xs flex items-start gap-2.5 ${
                    testResult.success
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                      : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
                  }`}
                >
                  {testResult.success ? (
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="font-semibold">
                      {testResult.success ? 'Handshake Verified' : 'Connection Warning'}
                    </div>
                    <div className="text-[11px] opacity-90 mt-0.5 font-mono">{testResult.message}</div>
                  </div>
                </div>
              )}
            </>
          ) : (
            /* GitHub Setup Instructions */
            <div className="space-y-4">
              <div className="p-3.5 bg-slate-950 rounded-lg border border-slate-800">
                <h4 className="text-xs font-semibold text-cyan-400 mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> Ready for GitHub Push
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  When uploading this repository to GitHub, configure environment variables in your local <code className="text-cyan-300 bg-slate-900 px-1 py-0.5 rounded">.env</code> or deployment platform (Vercel, Cloud Run, GitHub Secrets).
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono text-slate-400">Sample .env Configuration:</div>
                <pre className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-cyan-300 overflow-x-auto">
{`# Sovereign AI Model Configuration
VITE_AI_PROVIDER=gemini # 'gemini' | 'openai' | 'ollama' | 'anthropic' | 'custom' | 'offline'
VITE_MODEL_NAME=gemini-2.5-flash
VITE_AI_API_KEY=your_api_key_here
VITE_AI_BASE_URL=https://api.openai.com/v1

# Backward Compatibility
GEMINI_API_KEY=your_gemini_key_here`}
                </pre>
              </div>

              <div className="p-3 bg-cyan-950/20 border border-cyan-800/40 rounded-lg text-xs text-slate-300 space-y-1">
                <div className="font-semibold text-cyan-300">Features:</div>
                <ul className="list-disc list-inside space-y-1 text-slate-400 text-[11px]">
                  <li>Zero hardcoded API keys in repository files</li>
                  <li>Runtime model switching with localStorage memory</li>
                  <li>Seamless offline fallback when offline or no API key provided</li>
                  <li>Full support for local LLMs via Ollama, LM Studio, or vLLM</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between p-4 border-t border-slate-800 bg-slate-950/90">
          <button
            onClick={handleTestConnection}
            disabled={testResult.testing}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${testResult.testing ? 'animate-spin text-cyan-400' : ''}`} />
            {testResult.testing ? 'Testing Endpoint...' : 'Test Connection'}
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800 text-xs font-medium transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-lg shadow-cyan-950/50 transition"
            >
              <Sparkles className="w-3.5 h-3.5" /> Apply & Save Model
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelSelectorModal;
