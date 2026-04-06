import React, { useRef, useEffect, useState } from 'react';

interface VideoCardProps {
    videoUrl: string;
    name: string;
    description: string;
    instructions?: string;
    calories?: number;
}

const VideoCard: React.FC<VideoCardProps> = ({ videoUrl, name, description, instructions, calories }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.8
        };

        const callback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    if (!isSidebarOpen) {
                        videoRef.current?.play().catch(() => {});
                        setIsPlaying(true);
                    }
                } else {
                    videoRef.current?.pause();
                    setIsPlaying(false);
                }
            });
        };

        const observer = new IntersectionObserver(callback, options);
        if (videoRef.current) {
            observer.observe(videoRef.current);
        }

        return () => {
            if (videoRef.current) {
                observer.unobserve(videoRef.current);
            }
        };
    }, [isSidebarOpen]);

    const togglePlay = () => {
        if (isSidebarOpen) return;
        if (isPlaying) {
            videoRef.current?.pause();
            setIsPlaying(false);
        } else {
            videoRef.current?.play().catch(() => {});
            setIsPlaying(true);
        }
    };

    const toggleSidebar = (e: React.MouseEvent) => {
        e.stopPropagation();
        const nextState = !isSidebarOpen;
        setIsSidebarOpen(nextState);
        if (nextState) {
            videoRef.current?.pause();
            setIsPlaying(false);
        } else {
            videoRef.current?.play().catch(() => {});
            setIsPlaying(true);
        }
    };

    return (
        <div className={`video-card ${isSidebarOpen ? 'side-open' : ''}`} onClick={togglePlay}>
            <video
                ref={videoRef}
                className="video-element"
                src={videoUrl}
                loop
                playsInline
                muted
                {...({ referrerPolicy: "no-referrer" } as any)}
            />
            
            <div className={`floating-sidebar ${isSidebarOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={toggleSidebar}>&times;</button>
                <div className="sidebar-header">
                    <h2>{name}</h2>
                    {calories && <div className="calories-badge">{calories} kcal</div>}
                </div>
                <div className="sidebar-body">
                    <h3>Preparation</h3>
                    <div className="instructions-content">
                        {instructions || "No instructions provided for this item."}
                    </div>
                </div>
            </div>

            <div className="video-overlay">
                <div className="video-info">
                    <h2>{name}</h2>
                    <p className="video-description">{description}</p>
                </div>
                <button className="how-to-make-btn" onClick={toggleSidebar}>How to make</button>
            </div>
        </div>
    );
};

export default VideoCard;
