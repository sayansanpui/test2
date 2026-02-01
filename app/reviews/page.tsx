    'use client';

import React, { useEffect, useState } from 'react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { motion } from 'framer-motion';
import { Star, Quote, Calendar, ArrowUpDown } from 'lucide-react';
import { ReviewsSection } from '../../components/ReviewsSection';

interface Review {
    feedback_id: number;
    feedback_date: string;
    name: string;
    comments: string;
    rating: number;
    isactive: string;
}

export default function ReviewsPage() {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc'); // 'desc' = High to Low

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/feedback`);
                if (!response.ok) {
                    throw new Error('Failed to fetch reviews');
                }
                const data = await response.json();
                if (data.data) {
                    // Filter active reviews
                    const activeReviews = data.data.filter((r: Review) => r.isactive === "1");
                    setReviews(activeReviews);
                }
            } catch (err) {
                console.error("Error fetching reviews:", err);
                setError('Could not load reviews at this time.');
            } finally {
                setLoading(false);
            }
        };

        fetchReviews();
    }, []);

    const sortedReviews = [...reviews].sort((a, b) => {
        if (sortOrder === 'desc') {
            return b.rating - a.rating; // High to Low
        } else {
            return a.rating - b.rating; // Low to High
        }
    });

    const toggleSort = () => {
        setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc');
    };

    const renderStars = (rating: number) => {
        return [...Array(5)].map((_, index) => (
            <Star
                key={index}
                size={16}
                className={`${index < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
            />
        ));
    };

    return (
        <div className="min-h-screen bg-[#FAF7F2] font-inter">
            <Header />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-[#2B2B2B] text-[#FAF7F2]">
                <div className="max-w-[1200px] mx-auto px-8 text-center relative z-10">
                    <h1 className="text-5xl md:text-6xl font-playfair mb-6">Guest Reviews</h1>
                    <p className="text-xl text-[#EFE7DC] max-w-2xl mx-auto font-light">
                        Read about the experiences of our travelers and their journeys through the African wilderness.
                    </p>
                </div>
            </section>

            <main className="max-w-[1200px] mx-auto px-8 py-16">

                {loading ? (
                    <div className="flex justify-center items-center py-24">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2B2B2B]"></div>
                    </div>
                ) : error ? (
                    <div className="text-center text-red-500 py-12 text-lg">{error}</div>
                ) : (
                    <>
                        {/* Controls */}
                        <div className="flex justify-between items-center mb-12 border-b border-[#EAEAEA] pb-6">
                            <div>
                                <h2 className="text-2xl font-playfair text-[#2B2B2B]">{reviews.length} Reviews</h2>
                            </div>

                            <button
                                onClick={toggleSort}
                                className="flex items-center gap-2 px-6 py-3 bg-white border border-[#EAEAEA] rounded-full hover:shadow-md transition-all text-[#4A4A4A] font-medium"
                            >
                                <ArrowUpDown size={18} />
                                Sort by Rating: {sortOrder === 'desc' ? 'High to Low' : 'Low to High'}
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {sortedReviews.map((review, index) => (
                                <motion.div
                                    key={review.feedback_id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 relative border border-[#EAEAEA] flex flex-col"
                                >
                                    <div className="absolute top-6 right-6 text-gray-100">
                                        <Quote size={40} />
                                    </div>

                                    <div className="flex mb-4">
                                        {renderStars(review.rating)}
                                    </div>

                                    <div className="grow">
                                        <p className="text-[#4A4A4A] mb-6 leading-relaxed line-clamp-6">
                                            "{review.comments}"
                                        </p>
                                    </div>

                                    <div className="mt-6 pt-6 border-t border-gray-100">
                                        <h4 className="font-playfair font-bold text-lg text-[#2B2B2B]">{review.name}</h4>
                                        <div className="flex items-center text-sm text-gray-500 mt-2">
                                            <Calendar size={14} className="mr-2" />
                                            {new Date(review.feedback_date).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </>
                )}
            </main>

            <Footer />
        </div>
    );
}
