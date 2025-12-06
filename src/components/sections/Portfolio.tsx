'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { urlFor } from '@/sanity/lib/image';
import { X, Play, Maximize2, ChevronLeft, ChevronRight, Video, Image as ImageIcon } from 'lucide-react';

const categories = ['All', 'Video Production', 'Brand Identity', 'Motion Graphics', 'Photography', 'Reels'];

interface Project {
    _id: string;
    title: string;
    slug: { current: string };
    category: string;
    mainImage: any;
    mediaType?: 'image' | 'video';
    videoUrl?: string;
}

interface PortfolioProps {
    projects: Project[];
}

export const Portfolio = ({ projects = [] }: PortfolioProps) => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // If no projects are passed (e.g. during loading or error), use an empty array
    const safeProjects = projects || [];

    const filteredItems = React.useMemo(() => {
        return activeCategory === 'All'
            ? safeProjects
            : safeProjects.filter(item => item.category === activeCategory);
    }, [activeCategory, safeProjects]);

    const selectedProject = safeProjects.find(p => p._id === selectedId);

    // Navigation handlers
    const handleNext = useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (!selectedId) return;
        const currentIndex = filteredItems.findIndex(p => p._id === selectedId);
        if (currentIndex === -1) return;
        const nextIndex = (currentIndex + 1) % filteredItems.length;
        setSelectedId(filteredItems[nextIndex]._id);
    }, [selectedId, filteredItems]);

    const handlePrev = useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (!selectedId) return;
        const currentIndex = filteredItems.findIndex(p => p._id === selectedId);
        if (currentIndex === -1) return;
        const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
        setSelectedId(filteredItems[prevIndex]._id);
    }, [selectedId, filteredItems]);

    // Keyboard support
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!selectedId) return;
            if (e.key === 'Escape') setSelectedId(null);
            if (e.key === 'ArrowRight') handleNext();
            if (e.key === 'ArrowLeft') handlePrev();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedId, handleNext, handlePrev]);

    return (
        <section id="portfolio" className="py-24 bg-background scroll-mt-20">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="text-center mb-16">
                    <span className="text-accent font-medium tracking-wider uppercase text-sm mb-4 block">
                        Our Portfolio
                    </span>
                    <h2 className="text-5xl md:text-6xl font-bold font-heading mb-8">
                        Stories In Frames
                    </h2>

                    <div className="flex flex-wrap justify-center gap-3">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border border-transparent",
                                    activeCategory === cat
                                        ? "bg-primary text-white shadow-lg border-primary"
                                        : "bg-secondary/30 text-muted-foreground hover:bg-secondary hover:text-primary hover:border-border"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div layout className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                    <AnimatePresence>
                        {filteredItems.map((item) => (
                            <motion.div
                                layoutId={`card-${item._id}`}
                                key={item._id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                onClick={() => setSelectedId(item._id)}
                                className="relative group rounded-3xl overflow-hidden break-inside-avoid cursor-pointer bg-secondary/10"
                            >
                                <div className="aspect-[4/5] md:aspect-[3/4] lg:aspect-video w-full relative">
                                    {item.mediaType === 'video' && item.videoUrl ? (
                                        <video
                                            src={item.videoUrl}
                                            className="w-full h-full object-cover"
                                            muted
                                            loop
                                            playsInline
                                            autoPlay
                                            webkit-playsinline="true"
                                            x-webkit-airplay="allow"
                                            poster={item.mainImage ? urlFor(item.mainImage).width(800).url() : undefined}
                                        />
                                    ) : (
                                        item.mainImage && (
                                            <Image
                                                src={urlFor(item.mainImage).width(800).url()}
                                                alt={item.title}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                            />
                                        )
                                    )}
                                </div>

                                {/* Media Type Badge - Always visible for better UX */}
                                <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-md border border-white/10 p-2 rounded-full text-white z-20">
                                    {item.mediaType === 'video' ? <Video size={14} /> : <ImageIcon size={14} />}
                                </div>

                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6">
                                    <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mx-auto mb-4 text-white hover:scale-110 transition-transform border border-white/20">
                                            {item.mediaType === 'video' ? <Play className="w-6 h-6 fill-current" /> : <Maximize2 className="w-6 h-6" />}
                                        </div>
                                        <h3 className="text-white text-xl font-bold mb-1">{item.title}</h3>
                                        <p className="text-white/70 text-sm tracking-widest uppercase">{item.category}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Lightbox / Modal */}
                <AnimatePresence>
                    {selectedProject && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[60] flex items-center justify-center bg-black md:bg-black/95 md:backdrop-blur-md md:p-4"
                            onClick={() => setSelectedId(null)}
                        >
                            {/* Close Button */}
                            <button
                                className="absolute top-4 right-4 md:top-6 md:right-6 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white hover:text-black transition-all"
                                onClick={() => setSelectedId(null)}
                            >
                                <X size={24} />
                            </button>

                            {/* Nav Buttons - Hidden on mobile for cleaner look */}
                            <button
                                className="hidden md:block absolute left-2 md:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white hover:text-black transition-all z-50 backdrop-blur-sm"
                                onClick={handlePrev}
                                aria-label="Previous project"
                            >
                                <ChevronLeft size={24} className="md:w-8 md:h-8" />
                            </button>
                            <button
                                className="hidden md:block absolute right-2 md:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white hover:text-black transition-all z-50 backdrop-blur-sm"
                                onClick={handleNext}
                                aria-label="Next project"
                            >
                                <ChevronRight size={24} className="md:w-8 md:h-8" />
                            </button>

                            <motion.div
                                layoutId={`card-${selectedProject._id}`}
                                className="relative w-full h-full md:max-w-7xl md:max-h-[85vh] md:rounded-2xl overflow-hidden shadow-2xl bg-black"
                                onClick={(e) => e.stopPropagation()}
                                drag="x"
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.2}
                                onDragEnd={(e, { offset, velocity }) => {
                                    const swipe = Math.abs(offset.x) * velocity.x;
                                    const swipeConfidenceThreshold = 10000;
                                    if (swipe < -swipeConfidenceThreshold) {
                                        handleNext();
                                    } else if (swipe > swipeConfidenceThreshold) {
                                        handlePrev();
                                    }
                                }}
                            >
                                {selectedProject.mediaType === 'video' && selectedProject.videoUrl ? (
                                    <div className="w-full h-full flex items-center justify-center bg-black">
                                        <video
                                            src={selectedProject.videoUrl}
                                            className="w-full h-full object-cover md:object-contain"
                                            controls
                                            autoPlay
                                            playsInline
                                            webkit-playsinline="true"
                                            x-webkit-airplay="allow"
                                            controlsList="nodownload"
                                            preload="metadata"
                                        />
                                    </div>
                                ) : (
                                    selectedProject.mainImage && (
                                        <div className="relative w-full h-full md:h-[85vh] flex items-center justify-center">
                                            <Image
                                                src={urlFor(selectedProject.mainImage).url()}
                                                alt={selectedProject.title}
                                                fill
                                                className="object-contain"
                                                draggable={false}
                                            />
                                        </div>
                                    )
                                )}

                                {/* Caption Overlay - Instagram style */}
                                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none">
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 }}
                                    >
                                        <h3 className="text-lg md:text-4xl font-bold text-white mb-1 md:mb-2">{selectedProject.title}</h3>
                                        <div className="flex items-center gap-2 md:gap-4">
                                            <span className="px-2 py-0.5 md:px-3 md:py-1 rounded-full bg-accent text-black text-[10px] md:text-sm font-bold uppercase tracking-wider">
                                                {selectedProject.category}
                                            </span>
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="text-center mt-12">
                    <Button variant="outline" size="lg">View All Projects</Button>
                </div>
            </div>
        </section>
    );
};
