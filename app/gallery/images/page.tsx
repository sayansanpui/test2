'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { StaggeredContent, StaggerItem } from '../../../components/animations';
import { convertGoogleDriveUrl } from '@/app/utils/googleDriveHelper';
import { ReviewsSection } from '../../../components/ReviewsSection';

interface GalleryImage {
    id: number;
    image: string;
    alt: string;
}

export default function GalleryImagesPage() {
    const [images, setImages] = useState<GalleryImage[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchImages = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/gallery-images`);

                if (!response.ok) {
                    throw new Error('Failed to fetch images');
                }

                const result = await response.json();

                if (result.success && Array.isArray(result.data)) {
                    setImages(result.data);
                } else if (Array.isArray(result)) {
                    // Fallback for direct array response
                    setImages(result);
                } else {
                    setImages([]);
                }

            } catch (err) {
                console.error('Error fetching gallery images:', err);
                setError('Unable to load images at this time.');
            } finally {
                setLoading(false);
            }
        };

        fetchImages();
    }, []);

    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <Header />

            {/* Hero Section */}
            <section className="relative h-[50vh] min-h-[400px] w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        // Using a generic nature/safari image or the previous specific one if preferred.
                        // Ideally strictly matching the video page style (full blead).
                        backgroundImage: `url('https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=1943&auto=format&fit=crop')`
                    }}
                >
                    <div className="absolute inset-0 bg-black/40"></div>
                </div>

                <div className="relative z-10 text-center max-w-[800px] px-8">
                    <h1 className="text-[#FAF7F2] mb-4 text-4xl md:text-[56px] font-playfair font-normal leading-[1.2]">
                        Photo Gallery
                    </h1>
                    <p className="text-[#EFE7DC] text-lg md:text-[19px] font-inter leading-relaxed">
                        A collection of beautiful moments from our safaris and adventures
                    </p>
                </div>
            </section>

            {/* Image Content Section */}
            <section className="py-16 md:py-24 px-4 md:px-8">
                <div className="max-w-[1400px] mx-auto">
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#D4A373]"></div>
                        </div>
                    ) : error ? (
                        <div className="text-center py-12">
                            <p className="text-red-500 font-inter">{error}</p>
                            <button
                                onClick={() => window.location.reload()}
                                className="mt-4 px-6 py-2 border border-[#6F7F63] text-[#6F7F63] hover:bg-[#6F7F63] hover:text-[#FAF7F2] transition-colors rounded-sm text-sm font-inter"
                            >
                                Try Again
                            </button>
                        </div>
                    ) : images.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-[#6B6B6B] font-inter text-lg">No images found in the gallery yet.</p>
                        </div>
                    ) : (
                        <StaggeredContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {images.map((item) => (
                                <StaggerItem key={item.id} className="group">
                                    <div className="bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-[#EFE7DC] flex flex-col h-full">
                                        <div className="aspect-4/3 w-full relative bg-gray-100">
                                            <Image
                                                src={convertGoogleDriveUrl(item.image)}
                                                alt={item.alt || 'Gallery Image'}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            />
                                        </div>
                                        <div className="p-6 flex-grow">
                                            <h3 className="text-xl font-playfair text-[#2B2B2B] mb-2 line-clamp-2">
                                                {item.alt || 'Beautiful Moment'}
                                            </h3>
                                        </div>
                                    </div>
                                </StaggerItem>
                            ))}
                        </StaggeredContent>
                    )}
                </div>
            </section>

            <ReviewsSection />
            <Footer />
        </div>
    );
}
