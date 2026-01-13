'use client';

import { clsx } from 'clsx';
import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

interface ViewportSimulatorProps {
    url: string;
    isDesktopMode: boolean;
    userAgent: string;
    refreshKey: number;
    zoom: number;
}

export function ViewportSimulator({ url, isDesktopMode, userAgent, refreshKey, zoom }: ViewportSimulatorProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [baseScale, setBaseScale] = useState(1);

    useEffect(() => {
        if (!containerRef.current) return;

        const calculateScale = () => {
            // If we are in mobile mode, base scale is 1. 
            // User zoom is applied on top.

            if (!isDesktopMode) {
                setBaseScale(1);
                return;
            }

            // Target width 1280px for desktop view
            const targetWidth = 1280;
            const containerWidth = containerRef.current?.offsetWidth || 350;

            // Calculate ratio to fit width
            const ratio = containerWidth / targetWidth;
            setBaseScale(ratio);
        };

        calculateScale();
        window.addEventListener('resize', calculateScale);
        return () => window.removeEventListener('resize', calculateScale);
    }, [isDesktopMode]);

    const proxyUrl = url ? `/api/proxy?url=${encodeURIComponent(url)}&userAgent=${encodeURIComponent(userAgent)}` : '';

    // Final scale combines the "fit-to-screen" logic (baseScale) with user's manual zoom
    const currentScale = baseScale * zoom;

    return (
        <div ref={containerRef} className="flex-1 bg-neutral-950 overflow-hidden relative w-full h-full flex flex-col items-center justify-start pb-20">
            {/* Scrollable Container for Zoom */}
            <div className={clsx("w-full h-full overflow-auto flex justify-center no-scrollbar", zoom > 1 ? "items-start" : "items-center")}>

                <motion.div
                    className={clsx(
                        "bg-white shadow-2xl transition-all duration-300 ease-in-out origin-top overflow-hidden bg-white relative",
                        isDesktopMode ? "rounded-lg border border-neutral-800" : "w-full h-full"
                    )}
                    animate={{
                        width: isDesktopMode ? 1280 : '100%',
                        height: isDesktopMode ? 800 : '100%',
                        scale: currentScale,
                    }}
                    style={{
                        transformOrigin: 'top center',
                        marginTop: isDesktopMode ? (zoom > 1 ? 20 : 0) : 0
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 25
                    }}
                >
                    {url ? (
                        <iframe
                            key={refreshKey}
                            src={proxyUrl}
                            className="w-full h-full border-none bg-white"
                            title="Browser Viewport"
                            sandbox="allow-same-origin allow-scripts allow-forms"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center flex-col gap-4 bg-neutral-900 text-neutral-400">
                            {/* Clean Empty State */}
                        </div>
                    )}
                </motion.div>

            </div>

            {isDesktopMode && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-[10px] text-white/80 pointer-events-none shadow-lg z-10 transition-opacity hover:opacity-0">
                    Desktop View • {(currentScale * 100).toFixed(0)}%
                </div>
            )}
        </div>
    );
}
