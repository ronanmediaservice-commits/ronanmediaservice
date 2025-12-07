'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { ZoomIn, ZoomOut, Minimize2 } from 'lucide-react';

interface ZoomableImageProps {
    src: string;
    alt: string;
    className?: string;
}

export const ZoomableImage: React.FC<ZoomableImageProps> = ({ src, alt, className = '' }) => {
    const [scale, setScale] = useState(1);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const containerRef = useRef<HTMLDivElement>(null);

    const minScale = 1;
    const maxScale = 4;
    const zoomStep = 0.5;

    // Reset on image change
    // eslint-disable-next-line react-hooks/set-state-in-effect
    useEffect(() => {
        setScale(1);
        setPosition({ x: 0, y: 0 });
    }, [src]);

    // Zoom in
    const handleZoomIn = (e: React.MouseEvent) => {
        e.stopPropagation();
        setScale(prev => Math.min(prev + zoomStep, maxScale));
    };

    // Zoom out
    const handleZoomOut = (e: React.MouseEvent) => {
        e.stopPropagation();
        const newScale = Math.max(scale - zoomStep, minScale);
        setScale(newScale);
        if (newScale === 1) {
            setPosition({ x: 0, y: 0 });
        }
    };

    // Reset zoom
    const handleReset = (e: React.MouseEvent) => {
        e.stopPropagation();
        setScale(1);
        setPosition({ x: 0, y: 0 });
    };

    // Double click to zoom
    const handleDoubleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (scale === 1) {
            setScale(2);
        } else {
            setScale(1);
            setPosition({ x: 0, y: 0 });
        }
    };

    // Mouse drag
    const handleMouseDown = (e: React.MouseEvent) => {
        if (scale > 1) {
            e.stopPropagation();
            setIsDragging(true);
            setDragStart({
                x: e.clientX - position.x,
                y: e.clientY - position.y,
            });
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (isDragging && scale > 1) {
            e.stopPropagation();
            setPosition({
                x: e.clientX - dragStart.x,
                y: e.clientY - dragStart.y,
            });
        }
    };

    const handleMouseUp = (e: React.MouseEvent) => {
        if (scale > 1) {
            e.stopPropagation();
        }
        setIsDragging(false);
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
    };

    // Touch events for mobile
    const touchStartRef = useRef({ x: 0, y: 0, distance: 0 });
    const [isPinching, setIsPinching] = useState(false);

    const handleTouchStart = (e: React.TouchEvent) => {
        e.stopPropagation();
        if (e.touches.length === 2) {
            // Pinch to zoom
            setIsPinching(true);
            const touch1 = e.touches[0];
            const touch2 = e.touches[1];
            const distance = Math.hypot(
                touch2.clientX - touch1.clientX,
                touch2.clientY - touch1.clientY
            );
            touchStartRef.current.distance = distance;
        } else if (e.touches.length === 1 && scale > 1) {
            // Single touch drag
            const touch = e.touches[0];
            touchStartRef.current = {
                x: touch.clientX - position.x,
                y: touch.clientY - position.y,
                distance: 0,
            };
        }
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (e.touches.length === 2 && isPinching) {
            e.stopPropagation();
            // Pinch to zoom
            const touch1 = e.touches[0];
            const touch2 = e.touches[1];
            const distance = Math.hypot(
                touch2.clientX - touch1.clientX,
                touch2.clientY - touch1.clientY
            );
            const delta = distance - touchStartRef.current.distance;
            const newScale = Math.max(minScale, Math.min(maxScale, scale + delta * 0.01));
            setScale(newScale);
            touchStartRef.current.distance = distance;
        } else if (e.touches.length === 1 && scale > 1) {
            e.stopPropagation();
            // Single touch drag
            const touch = e.touches[0];
            setPosition({
                x: touch.clientX - touchStartRef.current.x,
                y: touch.clientY - touchStartRef.current.y,
            });
        }
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        e.stopPropagation();
        setIsPinching(false);
        if (scale === 1) {
            setPosition({ x: 0, y: 0 });
        }
    };

    // Wheel zoom
    const handleWheel = (e: React.WheelEvent) => {
        e.stopPropagation();
        e.preventDefault();
        const delta = e.deltaY > 0 ? -zoomStep : zoomStep;
        const newScale = Math.max(minScale, Math.min(maxScale, scale + delta));
        setScale(newScale);
        if (newScale === 1) {
            setPosition({ x: 0, y: 0 });
        }
    };

    return (
        <div
            ref={containerRef}
            className={`relative w-full h-full overflow-hidden ${className}`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onDoubleClick={handleDoubleClick}
            onWheel={handleWheel}
            style={{
                cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in',
                touchAction: scale > 1 ? 'none' : 'auto'
            }}
        >
            {/* Image */}
            <div
                style={{
                    transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
                    transition: isDragging || isPinching ? 'none' : 'transform 0.2s ease-out',
                }}
                className="w-full h-full flex items-center justify-center"
            >
                <Image
                    src={src}
                    alt={alt}
                    fill
                    className="object-contain pointer-events-none select-none"
                    draggable={false}
                />
            </div>

            {/* Zoom Controls - Desktop */}
            <div className="hidden md:flex absolute bottom-4 right-4 gap-2 pointer-events-auto z-10">
                <button
                    onClick={(e) => {
                        handleZoomOut(e);
                    }}
                    disabled={scale === minScale}
                    className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Zoom out"
                >
                    <ZoomOut size={20} />
                </button>
                <button
                    onClick={(e) => {
                        handleZoomIn(e);
                    }}
                    disabled={scale === maxScale}
                    className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Zoom in"
                >
                    <ZoomIn size={20} />
                </button>
                {scale > 1 && (
                    <button
                        onClick={(e) => {
                            handleReset(e);
                        }}
                        className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all"
                        aria-label="Reset zoom"
                    >
                        <Minimize2 size={20} />
                    </button>
                )}
            </div>

            {/* Zoom Indicator */}
            {scale > 1 && (
                <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md text-white text-sm font-medium pointer-events-none z-10">
                    {Math.round(scale * 100)}%
                </div>
            )}

            {/* Mobile Instructions */}
            {scale === 1 && (
                <div className="md:hidden absolute bottom-20 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md text-white text-xs pointer-events-none z-10 opacity-70">
                    Pinch to zoom • Double tap to zoom
                </div>
            )}
        </div>
    );
};
