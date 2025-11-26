import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Key, X } from 'lucide-react';
import Hero from './components/Hero';
import AppRequestForm from './components/AppRequestForm';
import LoadingAnimation from './components/LoadingAnimation';
import LivePreview from './components/LivePreview';
import CodePanel from './components/CodePanel';
import Gallery from './components/Gallery';
import Chatbot from './components/Chatbot';
import { generateAppWithClaude } from './services/claudeApi';
import { getApiKey, saveApiKey, saveGeneratedApp, getGeneratedApps } from './utils/storage';
import './App.css';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState('');
  const [currentApp, setCurrentApp] = useState(null);
  const [generatedApps, setGeneratedApps] = useState([]);

  useEffect(() => {
    // Check for API key
    const savedKey = getApiKey();
    if (savedKey) {
      setApiKey(savedKey);
    } else {
      setShowApiKeyModal(true);
    }

    // Load generated apps
    setGeneratedApps(getGeneratedApps());

    // Check for shared app in URL
    const params = new URLSearchParams(window.location.search);
    const appId = params.get('app');
    if (appId) {
      const apps = getGeneratedApps();
      const sharedApp = apps.find(a => a.id === appId);
      if (sharedApp) {
        setCurrentApp(sharedApp);
        scrollToPreview();
      }
    }
  }, []);

  const handleSaveApiKey = () => {
    if (apiKey.trim()) {
      saveApiKey(apiKey);
      setShowApiKeyModal(false);
    }
  };

  const scrollToChallenge = () => {
    document.getElementById('challenge')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToPreview = () => {
    setTimeout(() => {
      document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleGenerateApp = async (prompt) => {
    if (!apiKey) {
      setShowApiKeyModal(true);
      return;
    }

    setIsGenerating(true);
    setProgress('Initializing...');

    try {
      const code = await generateAppWithClaude(prompt, apiKey, setProgress);

      const newApp = {
        id: Date.now().toString(),
        name: prompt.slice(0, 50),
        description: prompt,
        code: code,
        createdAt: new Date().toISOString(),
        featured: false
      };

      saveGeneratedApp(newApp);
      setCurrentApp(newApp);
      setGeneratedApps([newApp, ...generatedApps]);
      scrollToPreview();
    } catch (error) {
      console.error('Generation error:', error);
      alert(`Error generating app: ${error.message}`);
    } finally {
      setIsGenerating(false);
      setProgress('');
    }
  };

  const handleSelectApp = (app) => {
    setCurrentApp(app);
    scrollToPreview();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* API Key Modal */}
      <AnimatePresence>
        {showApiKeyModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Key className="w-6 h-6 text-primary-600" />
                  <h2 className="text-2xl font-bold">Claude API Key</h2>
                </div>
                {apiKey && (
                  <button
                    onClick={() => setShowApiKeyModal(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              <p className="text-gray-600 mb-4">
                Enter your Claude API key to enable app generation and chatbot features.
              </p>

              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-ant-..."
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all mb-4"
              />

              <button
                onClick={handleSaveApiKey}
                disabled={!apiKey.trim()}
                className="w-full px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Save API Key
              </button>

              <p className="text-xs text-gray-500 mt-4">
                Your API key is stored locally and never sent to our servers.
                Get your key from{' '}
                <a
                  href="https://console.anthropic.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:underline"
                >
                  console.anthropic.com
                </a>
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Loading Animation */}
      {isGenerating && <LoadingAnimation progress={progress} />}

      {/* Hero Section */}
      <Hero onGetStarted={scrollToChallenge} />

      {/* App Request Form */}
      <AppRequestForm onSubmit={handleGenerateApp} isLoading={isGenerating} />

      {/* Preview Section */}
      {currentApp && (
        <section id="preview" className="py-20 px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h2 className="text-3xl font-bold mb-2">{currentApp.name}</h2>
              <p className="text-gray-600">{currentApp.description}</p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-8">
              <LivePreview code={currentApp.code} appName={currentApp.name} />
              <CodePanel
                code={currentApp.code}
                appName={currentApp.name}
                appId={currentApp.id}
              />
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      <Gallery generatedApps={generatedApps} onSelectApp={handleSelectApp} />

      {/* Chatbot */}
      <Chatbot />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-2">Vibe Code Challenge</h3>
          <p className="text-gray-400 mb-4">
            Powered by Claude AI • Built with React & Tailwind CSS
          </p>
          <button
            onClick={() => setShowApiKeyModal(true)}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            Update API Key
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
