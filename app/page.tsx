'use client';

import { useState } from 'react';
import { BrowserControls, USER_AGENTS } from '@/components/Browser/BrowserControls';
import { ViewportSimulator } from '@/components/Browser/ViewportSimulator';
import { Search, Globe, ArrowRight, Monitor, Smartphone, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

export default function Home() {
  const [url, setUrl] = useState('');
  const [activeUrl, setActiveUrl] = useState('');

  const [userAgent, setUserAgent] = useState(USER_AGENTS.desktop);
  const [isDesktopMode, setIsDesktopMode] = useState(true);
  const [selectedMode, setSelectedMode] = useState<'desktop' | 'mobile'>('desktop');

  const [refreshKey, setRefreshKey] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [hasStarted, setHasStarted] = useState(false);

  const handleModeSelect = (mode: 'desktop' | 'mobile') => {
    setSelectedMode(mode);
    if (mode === 'desktop') {
      setUserAgent(USER_AGENTS.desktop);
      setIsDesktopMode(true);
    } else {
      setUserAgent(USER_AGENTS.mobile_ios);
      setIsDesktopMode(false);
    }
  };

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
            className="flex-1 flex flex-col items-center justify-center p-6 space-y-10 max-w-lg mx-auto w-full z-10"
          >
            {/* Header */}
            <div className="text-center space-y-4">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl mx-auto flex items-center justify-center shadow-2xl shadow-blue-900/40 mb-6 rotate-3 hover:rotate-6 transition-transform duration-300 border border-white/10">
                <Globe className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-b from-white via-white to-neutral-400 bg-clip-text text-transparent">
                Web Spoofer
              </h1>
              <p className="text-neutral-400 text-lg max-w-sm mx-auto leading-relaxed">
                Experience the web as any device. <br />Override User Agents & Screen Sizes.
              </p>
            </div>

            {/* Config & Input */}
            <div className="w-full space-y-6">

              {/* Device Selector */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleModeSelect('desktop')}
                  className={clsx(
                    "relative p-4 rounded-2xl border transition-all duration-200 flex flex-col items-center gap-3 group",
                    selectedMode === 'desktop'
                      ? "bg-blue-600/10 border-blue-500 shadow-lg shadow-blue-500/10"
                      : "bg-neutral-900/50 border-neutral-800 hover:bg-neutral-800 hover:border-neutral-700"
                  )}
                >
                  <div className={clsx("p-3 rounded-xl transition-colors", selectedMode === 'desktop' ? "bg-blue-600" : "bg-neutral-800 group-hover:bg-neutral-700")}>
                    <Monitor className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-center">
                    <h3 className={clsx("font-semibold text-sm", selectedMode === 'desktop' ? "text-white" : "text-neutral-300")}>Desktop</h3>
                    <p className="text-[10px] text-neutral-500 mt-1">Simulates PC View</p>
                  </div>
                  {selectedMode === 'desktop' && (
                    <div className="absolute top-3 right-3 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-black">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleModeSelect('mobile')}
                  className={clsx(
                    "relative p-4 rounded-2xl border transition-all duration-200 flex flex-col items-center gap-3 group",
                    selectedMode === 'mobile'
                      ? "bg-purple-600/10 border-purple-500 shadow-lg shadow-purple-500/10"
                      : "bg-neutral-900/50 border-neutral-800 hover:bg-neutral-800 hover:border-neutral-700"
                  )}
                >
                  <div className={clsx("p-3 rounded-xl transition-colors", selectedMode === 'mobile' ? "bg-purple-600" : "bg-neutral-800 group-hover:bg-neutral-700")}>
                    <Smartphone className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-center">
                    <h3 className={clsx("font-semibold text-sm", selectedMode === 'mobile' ? "text-white" : "text-neutral-300")}>Mobile</h3>
                    <p className="text-[10px] text-neutral-500 mt-1">Simulates Phone View</p>
                  </div>
                  {selectedMode === 'mobile' && (
                    <div className="absolute top-3 right-3 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center border-2 border-black">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                </button>
              </div>

              {/* URL Input */}
              <form onSubmit={handleLandingSubmit} className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-neutral-500 group-focus-within:text-blue-500 transition-colors" />
                </div>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Enter website URL..."
                  className="block w-full pl-14 pr-14 py-5 border border-neutral-800 rounded-2xl bg-neutral-900/80 backdrop-blur-xl text-lg text-white placeholder-neutral-600 focus:outline-none focus:bg-neutral-950 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all shadow-xl"
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={!url}
                  className="absolute inset-y-2 right-2 aspect-square bg-white hover:bg-neutral-200 disabled:opacity-0 disabled:scale-95 text-black rounded-xl flex items-center justify-center transition-all duration-200 shadow-lg"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>

            </div>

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
