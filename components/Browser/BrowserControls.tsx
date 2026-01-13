'use client';

import { Search, Monitor, Smartphone, RotateCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';
import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface BrowserControlsProps {
    url: string;
    setUrl: (url: string) => void;
    userAgent: string;
    setUserAgent: (ua: string) => void;
    isDesktopMode: boolean;
    setIsDesktopMode: (mode: boolean) => void;
    onNavigate: () => void;
    zoom: number;
    setZoom: (zoom: number) => void;
}

export const USER_AGENTS = {
    desktop: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    mobile_ios: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
    mobile_android: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36"
};

export function BrowserControls({
    url,
    setUrl,
    userAgent,
    setUserAgent,
    isDesktopMode,
    setIsDesktopMode,
    onNavigate,
    zoom,
    setZoom
}: BrowserControlsProps) {

    const [showSettings, setShowSettings] = useState(false);
    const settingsRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            onNavigate();
            inputRef.current?.blur();
        }
    };

    // Close menu when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
                setShowSettings(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <>
            {/* Bottom Bar Container */}
            <div className="bg-neutral-900/95 backdrop-blur-xl border-t border-neutral-800 pb-safe pt-2 px-4 fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 shadow-2xl">
                <div className="flex items-center justify-between gap-3 h-14 max-w-2xl mx-auto">

                    {/* Navigation Mockups */}
                    <button className="text-blue-500 p-2 opacity-50 hover:bg-neutral-800 rounded-full transition-colors"><ChevronLeft /></button>
                    <button className="text-blue-500 p-2 opacity-50 hover:bg-neutral-800 rounded-full transition-colors"><ChevronRight /></button>

                    {/* Address Bar Pill */}
                    <div className="flex-1 bg-neutral-800 rounded-xl flex items-center h-10 relative group border border-neutral-700/50 shadow-inner">

                        {/* Aa Button */}
                        <button
                            onClick={() => setShowSettings(!showSettings)}
                            className="text-white h-full px-3 hover:bg-neutral-700/80 rounded-l-xl transition-colors flex items-center justify-center gap-0.5"
                        >
                            <span className="text-[10px] font-medium leading-none mt-1">A</span>
                            <span className="text-sm font-medium leading-none">A</span>
                        </button>

                        {/* URL Input */}
                        <div className="flex-1 relative h-full">
                            <input
                                ref={inputRef}
                                type="text"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                onKeyDown={handleKeyDown}
                                onFocus={(e) => e.target.select()}
                                placeholder="Search or enter website name"
                                className="w-full h-full bg-transparent text-white text-center text-[15px] placeholder-neutral-500 focus:outline-none focus:text-left px-2 leading-normal"
                            />
                            {!url && <Search className="w-3 h-3 text-neutral-500 absolute left-1/2 -ml-20 top-1/2 -translate-y-1/2 pointer-events-none opacity-50" />}
                        </div>

                        {/* Reload Button */}
                        <button onClick={onNavigate} className="h-full px-3 text-white hover:bg-neutral-700/80 rounded-r-xl transition-colors flex items-center">
                            <RotateCw className="w-3.5 h-3.5" />
                        </button>
                    </div>

                    {/* Tabs / Window Mockup */}
                    <div className="p-2 relative">
                        <div className="w-5 h-5 border-[1.5px] border-white rounded-[4px] flex items-center justify-center text-[9px] font-bold">1</div>
                    </div>

                </div>
            </div>

            {/* Settings Menu (Popover) */}
            <AnimatePresence>
                {showSettings && (
                    <>
                        {/* Backdrop for mobile feel */}
                        <div className="fixed inset-0 bg-black/20 z-40" onClick={() => setShowSettings(false)} />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-neutral-800/90 backdrop-blur-2xl border border-neutral-700/50 rounded-2xl shadow-2xl z-50 text-white overflow-hidden"
                            ref={settingsRef}
                        >
                            <div className="p-2 space-y-2">
                                {/* Zoom / Size Controls */}
                                <div className="flex items-center justify-between px-6 py-4 bg-neutral-700/30 rounded-xl">
                                    <button
                                        onClick={() => setZoom(Math.max(0.25, zoom - 0.1))}
                                        className="p-2 hover:bg-neutral-600/50 rounded-lg transition-colors"
                                    >
                                        <span className="text-xs font-medium">A</span>
                                    </button>
                                    <span className="text-sm font-semibold tracking-wide">{(zoom * 100).toFixed(0)}%</span>
                                    <button
                                        onClick={() => setZoom(Math.min(3, zoom + 0.1))}
                                        className="p-2 hover:bg-neutral-600/50 rounded-lg transition-colors"
                                    >
                                        <span className="text-xl font-medium">A</span>
                                    </button>
                                </div>

                                <div className="h-px bg-neutral-700/50 mx-2" />

                                {/* Desktop Mode Toggle */}
                                <button
                                    onClick={() => setIsDesktopMode(!isDesktopMode)}
                                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-neutral-700/50 rounded-xl transition-colors text-[15px]"
                                >
                                    <span>Request {isDesktopMode ? "Mobile" : "Desktop"} Website</span>
                                    <Monitor className="w-5 h-5 text-neutral-400" />
                                </button>

                                <div className="h-px bg-neutral-700/50 mx-2" />

                                {/* User Agent Section */}
                                <div className="pt-2">
                                    <div className="px-4 pb-1 text-[11px] text-neutral-400 font-semibold tracking-wider uppercase opacity-70">User Agent</div>
                                    <div className="space-y-0.5">
                                        <button
                                            onClick={() => setUserAgent(USER_AGENTS.mobile_ios)}
                                            className={clsx("w-full flex items-center justify-between px-4 py-3 hover:bg-neutral-700/50 rounded-xl transition-colors text-[15px]", userAgent === USER_AGENTS.mobile_ios ? "text-blue-400 bg-blue-500/10" : "")}
                                        >
                                            <span>Mobile (iOS)</span>
                                            {userAgent === USER_AGENTS.mobile_ios && <Smartphone className="w-5 h-5" />}
                                        </button>
                                        <button
                                            onClick={() => setUserAgent(USER_AGENTS.mobile_android)}
                                            className={clsx("w-full flex items-center justify-between px-4 py-3 hover:bg-neutral-700/50 rounded-xl transition-colors text-[15px]", userAgent === USER_AGENTS.mobile_android ? "text-blue-400 bg-blue-500/10" : "")}
                                        >
                                            <span>Mobile (Android)</span>
                                            {userAgent === USER_AGENTS.mobile_android && <Smartphone className="w-5 h-5" />}
                                        </button>
                                        <button
                                            onClick={() => setUserAgent(USER_AGENTS.desktop)}
                                            className={clsx("w-full flex items-center justify-between px-4 py-3 hover:bg-neutral-700/50 rounded-xl transition-colors text-[15px]", userAgent === USER_AGENTS.desktop ? "text-blue-400 bg-blue-500/10" : "")}
                                        >
                                            <span>Desktop (Chrome)</span>
                                            {userAgent === USER_AGENTS.desktop && <Monitor className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
