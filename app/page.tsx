'use client';

import { useState } from 'react';
import { BrowserControls, USER_AGENTS } from '@/components/Browser/BrowserControls';
import { ViewportSimulator } from '@/components/Browser/ViewportSimulator';
import { Search, Globe, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [url, setUrl] = useState('');
  const [activeUrl, setActiveUrl] = useState('');
  const [userAgent, setUserAgent] = useState(USER_AGENTS.desktop);
  const [isDesktopMode, setIsDesktopMode] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [hasStarted, setHasStarted] = useState(false);

  const handleNavigate = () => {
    if (!url) return;
    setActiveUrl(url);
    setRefreshKey(prev => prev + 1);
    setHasStarted(true);
  };

  const handleLandingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleNavigate();
  };

  return (
    <div className="h-screen w-full flex flex-col bg-neutral-950 text-white overflow-hidden font-sans relative">

      <AnimatePresence mode="wait">
        {!hasStarted ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
            className="flex-1 flex flex-col items-center justify-center p-6 space-y-8 max-w-md mx-auto w-full z-10"
          >
            <div className="text-center space-y-2">
              <div className="w-20 h-20 bg-blue-600 rounded-3xl mx-auto flex items-center justify-center shadow-lg shadow-blue-900/20 mb-6 rotate-3 hover:rotate-6 transition-transform">
                <Globe className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-transparent">
                Web Spoofer
              </h1>
              <p className="text-neutral-500">
                Browse the web as any device, from any device.
              </p>
            </div>

            <form onSubmit={handleLandingSubmit} className="w-full space-y-4">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-neutral-500 group-focus-within:text-blue-500 transition-colors" />
                </div>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Enter a URL to start..."
                  className="block w-full pl-12 pr-12 py-4 border border-neutral-800 rounded-2xl bg-neutral-900/50 backdrop-blur-sm text-lg text-white placeholder-neutral-600 focus:outline-none focus:bg-neutral-900 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all shadow-xl"
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={!url}
                  className="absolute inset-y-2 right-2 aspect-square bg-blue-600 hover:bg-blue-500 disabled:opacity-0 disabled:scale-95 text-white rounded-xl flex items-center justify-center transition-all duration-200"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              <div className="flex justify-center gap-4 text-xs text-neutral-600">
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Desktop UA</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-purple-500" /> Mobile View</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-orange-500" /> Secure Proxy</span>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="browser"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 w-full h-full relative z-0 flex flex-col"
          >
            <div className="flex-1 w-full relative">
              <ViewportSimulator
                url={activeUrl}
                isDesktopMode={isDesktopMode}
                userAgent={userAgent}
                refreshKey={refreshKey}
                zoom={zoom}
              />
            </div>

            <BrowserControls
              url={url}
              setUrl={setUrl}
              userAgent={userAgent}
              setUserAgent={setUserAgent}
              isDesktopMode={isDesktopMode}
              setIsDesktopMode={setIsDesktopMode}
              onNavigate={handleNavigate}
              zoom={zoom}
              setZoom={setZoom}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
