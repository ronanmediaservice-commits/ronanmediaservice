'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Maximize, Volume2, VolumeX } from 'lucide-react';

interface VideoPlayerProps {
    src: string;
    poster?: string;
    className?: string;
    autoPlay?: boolean;
    muted?: boolean;
    loop?: boolean;
    controls?: boolean;
    showCustomControls?: boolean;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
    src,
    poster,
    className = '',
    autoPlay = false,
    muted = false,
    loop = false,
    controls = true,
    showCustomControls = false,
}) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(autoPlay);
    const [isMuted, setIsMuted] = useState(muted);
    const [showControls, setShowControls] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);

        video.addEventListener('play', handlePlay);
        video.addEventListener('pause', handlePause);

        return () => {
            video.removeEventListener('play', handlePlay);
            video.removeEventListener('pause', handlePause);
        };
    }, []);

    const togglePlay = () => {
        const video = videoRef.current;
        if (!video) return;

        if (isPlaying) {
            video.pause();
        } else {
            video.play();
        }
    };

    const toggleMute = () => {
        const video = videoRef.current;
        if (!video) return;

        video.muted = !video.muted;
        setIsMuted(!isMuted);
    };

    const toggleFullscreen = () => {
        const video = videoRef.current;
        if (!video) return;

        // Modern browsers
        if (video.requestFullscreen) {
            video.requestFullscreen();
        }
        // Safari iOS
        else if ((video as any).webkitEnterFullscreen) {
            (video as any).webkitEnterFullscreen();
        }
        // Safari desktop
        else if ((video as any).webkitRequestFullscreen) {
            (video as any).webkitRequestFullscreen();
        }
        // Firefox
        else if ((video as any).mozRequestFullScreen) {
            (video as any).mozRequestFullScreen();
        }
        // IE/Edge
        else if ((video as any).msRequestFullscreen) {
            (video as any).msRequestFullscreen();
        }
    };

    return (
        <div
            className={`relative group ${className}`}
            onMouseEnter={() => showCustomControls && setShowControls(true)}
            onMouseLeave={() => showCustomControls && setShowControls(false)}
        >
            <video
                ref={videoRef}
                src={src}
                poster={poster}
                className="w-full h-full object-contain"
                autoPlay={autoPlay}
                muted={muted}
                loop={loop}
                controls={controls && !showCustomControls}
                playsInline
                webkit-playsinline="true"
                x-webkit-airplay="allow"
                controlsList="nodownload"
                preload="metadata"
                // iOS specific attributes
                x5-video-player-type="h5"
                x5-video-player-fullscreen="true"
                x5-video-orientation="portraint"
            />

            {/* Custom Controls Overlay */}
            {showCustomControls && (
                <div
                    className={`absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'
                        }`}
                >
                    <div className="flex items-center gap-4">
                        {/* Play/Pause Button */}
                        <button
                            onClick={togglePlay}
                            className="p-4 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 transition-all text-white"
                            aria-label={isPlaying ? 'Pause' : 'Play'}
                        >
                            {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                        </button>

                        {/* Mute/Unmute Button */}
                        <button
                            onClick={toggleMute}
                            className="p-4 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 transition-all text-white"
                            aria-label={isMuted ? 'Unmute' : 'Mute'}
                        >
                            {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
                        </button>

                        {/* Fullscreen Button */}
                        <button
                            onClick={toggleFullscreen}
                            className="p-4 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 transition-all text-white"
                            aria-label="Fullscreen"
                        >
                            <Maximize size={24} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
