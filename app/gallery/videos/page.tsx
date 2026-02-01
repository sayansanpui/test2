'use client';

import React, { useEffect, useState } from 'react';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { AnimatedSection, StaggeredContent, StaggerItem } from '../../../components/animations';
import { ReviewsSection } from '../../../components/ReviewsSection';
import Image from 'next/image';
import { Play, X } from 'lucide-react';

interface Video {
    id: number;
    video_url: string;
    alt: string;
    created_at: string;
}

export default function GalleryVideos() {
    const [videos, setVideos] = useState<Video[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
    const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/gallery-videos`);
                if (!response.ok) {
                    throw new Error('Failed to fetch videos');
                }
                const result = await response.json();
                if (result.success) {
                    setVideos(result.data);
                } else {
                    throw new Error(result.message || 'Failed to load videos');
                }
            } catch (err) {
                console.error('Error fetching videos:', err);
                setError('Unable to load videos at this time.');
            } finally {
                setLoading(false);
            }
        };

        fetchVideos();
    }, []);

    const getEmbedUrl = (url: string) => {
        // Simple handler for YouTube URLs to ensure they are embeddable
        if (url.includes('youtube.com/watch?v=')) {
            return url.replace('watch?v=', 'embed/');
        }
        if (url.includes('youtu.be/')) {
            return url.replace('youtu.be/', 'www.youtube.com/embed/');
        }
        return url;
    };

    const isYoutube = (url: string) => url.includes('youtube.com') || url.includes('youtu.be');

    const getYoutubeId = (url: string) => {
        const match = url.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=|youtube\.com\/embed\/)([^&?]+)/);
        return match ? match[1] : null;
    };

    const handleImageError = (id: string) => {
        setFailedImages(prev => {
            const newSet = new Set(prev);
            newSet.add(id);
            return newSet;
        });
    };

    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <Header />
            {/* Hero Section */}
            <section className="relative h-[50vh] min-h-[400px] w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1498939775371-332306236341?q=80&w=2070&auto=format&fit=crop')`
                    }}
                >
                    <div className="absolute inset-0 bg-black/40"></div>
                </div>

                <div className="relative z-10 text-center max-w-[800px] px-8">
                    <h1 className="text-[#FAF7F2] mb-4 text-4xl md:text-[56px] font-playfair font-normal leading-[1.2]">
                        Video Gallery
                    </h1>
                    <p className="text-[#EFE7DC] text-lg md:text-[19px] font-inter leading-relaxed">
                        Experience our breathtaking safaris in motion
                    </p>
                </div>
            </section>

            {/* Video Content Section */}
            <section className="py-16 md:py-24 px-4 md:px-8">
                <div className="max-w-[1400px] mx-auto">
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#D4A373]"></div>
                        </div>
                    ) : error ? (
                        <div className="text-center py-12">
                            <p className="text-red-500 font-inter">{error}</p>
                        </div>
                    ) : videos.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-[#6B6B6B] font-inter text-lg">No videos available at the moment.</p>
                        </div>
                    ) : (
                        <StaggeredContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {videos.map((video) => {
                                const videoId = getYoutubeId(video.video_url);
                                const isFailed = videoId && failedImages.has(videoId.toString());
                                return (
                                    <StaggerItem key={video.id} className="group">
                                        <div
                                            className="bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-[#EFE7DC] cursor-pointer"
                                            onClick={() => setSelectedVideo(video)}
                                        >
                                            <div className="aspect-video w-full bg-black relative overflow-hidden">
                                                {isYoutube(video.video_url) && videoId ? (
                                                    <>
                                                        <Image
                                                            src={`https://img.youtube.com/vi/${videoId}/${isFailed ? 'hqdefault' : 'maxresdefault'}.jpg`}
                                                            alt={video.alt}
                                                            fill
                                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                            onError={() => handleImageError(videoId)}
                                                        />
                                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                                                            <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/50">
                                                                <Play className="w-8 h-8 text-white fill-white ml-1" />
                                                            </div>
                                                        </div>
                                                    </>
                                                ) : (
                                                    <video
                                                        className="w-full h-full object-cover"
                                                        src={video.video_url}
                                                    />
                                                )}
                                            </div>
                                            <div className="p-6">
                                                <h3 className="text-xl font-playfair text-[#2B2B2B] mb-2 line-clamp-2 group-hover:text-[#D4A373] transition-colors">
                                                    {video.alt}
                                                </h3>
                                            </div>
                                        </div>
                                    </StaggerItem>
                                );
                            })}
                        </StaggeredContent>
                    )}
                </div>
            </section>

            {/* Video Modal */}
            {selectedVideo && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 md:p-8 backdrop-blur-sm"
                    onClick={() => setSelectedVideo(null)}
                >
                    <button
                        onClick={() => setSelectedVideo(null)}
                        className="absolute top-4 right-4 z-50 text-white/70 hover:text-white transition-colors p-2"
                    >
                        <X size={40} />
                    </button>

                    <div
                        className="relative w-full max-w-6xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl"
                        onClick={e => e.stopPropagation()}
                    >
                        {isYoutube(selectedVideo.video_url) ? (
                            <iframe
                                src={`${getEmbedUrl(selectedVideo.video_url)}${getEmbedUrl(selectedVideo.video_url).includes('?') ? '&' : '?'}autoplay=1`}
                                title={selectedVideo.alt}
                                className="w-full h-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        ) : (
                            <video
                                controls
                                autoPlay
                                className="w-full h-full"
                                src={selectedVideo.video_url}
                            />
                        )}
                    </div>
                </div>
            )}

            <ReviewsSection />
            <Footer />
        </div>
    );
}
