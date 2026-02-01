'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Quote, Calendar, X, MessageSquarePlus } from 'lucide-react';

interface Review {
    feedback_id: number;
    feedback_date: string;
    name: string;
    comments: string;
    rating: number;
    isactive: string;
}

interface ReviewFormProps {
    onClose: () => void;
    onSuccess: () => void;
}

function ReviewForm({ onClose, onSuccess }: ReviewFormProps) {
    const [name, setName] = useState('');
    const [rating, setRating] = useState(5);
    const [comments, setComments] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/feedback`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, rating, comments }),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || 'Failed to submit review');
            }

            onSuccess();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#6F7F63] to-[#8FA87D]"></div>

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-all"
                >
                    <X size={20} />
                </button>

                <div className="text-center mb-8">
                    <h3 className="text-2xl font-playfair font-bold text-[#2B2B2B] mb-2">Share your experience</h3>
                    <p className="text-gray-500 text-sm font-inter">We value your feedback and suggestions</p>
                </div>

                {error && (
                    <div className="mb-6 text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-100 flex items-center justify-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2 font-inter">Your Name</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#6F7F63]/20 focus:border-[#6F7F63] outline-none transition-all font-inter text-gray-800 placeholder:text-gray-400"
                            placeholder="e.g. John Doe"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2 font-inter">Rate your stay</label>
                        <div className="flex gap-2 justify-center py-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRating(star)}
                                    className="focus:outline-none transition-all hover:scale-110 p-1 group"
                                >
                                    <Star
                                        size={32}
                                        className={`${star <= rating ? 'fill-yellow-400 text-yellow-400 drop-shadow-sm' : 'text-gray-200 group-hover:text-gray-300'}`}
                                        strokeWidth={1.5}
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2 font-inter">Your Review</label>
                        <textarea
                            required
                            value={comments}
                            onChange={(e) => setComments(e.target.value)}
                            rows={4}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#6F7F63]/20 focus:border-[#6F7F63] outline-none transition-all resize-none font-inter text-gray-800 placeholder:text-gray-400"
                            placeholder="Tell us what you liked..."
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3.5 bg-[#6F7F63] text-white rounded-lg font-medium hover:bg-[#5a6b4f] transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-[#6F7F63]/20 flex items-center justify-center gap-2"
                    >
                        {submitting ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                <span>Publishing...</span>
                            </>
                        ) : (
                            'Submit Review'
                        )}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}

function ReviewsList({ refreshTrigger }: { refreshTrigger: number }) {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                // Add a timestamp to prevent caching
                const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/feedback?t=${Date.now()}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch reviews');
                }
                const data = await response.json();
                if (data.data) {
                    // Sort locally just in case, though backend does it
                    const activeReviews = data.data
                        .filter((r: Review) => r.isactive === "1")
                        .slice(0, 6);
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
    }, [refreshTrigger]);

    const renderStars = (rating: number) => {
        return [...Array(5)].map((_, index) => (
            <Star
                key={index}
                size={16}
                className={`${index < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
            />
        ));
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#2B2B2B]"></div>
            </div>
        );
    }

    if (error) {
        return <div className="text-center text-red-500 py-8 font-inter">{error}</div>;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {reviews.map((review, index) => (
                <motion.div
                    key={review.feedback_id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 relative border border-[#EAEAEA]"
                >
                    <Quote className="absolute top-6 right-6 text-gray-100" size={48} />

                    <div className="flex mb-4">
                        {renderStars(review.rating)}
                    </div>

                    <p className="text-[#4A4A4A] mb-6 font-inter leading-relaxed line-clamp-4 min-h-[100px]">
                        "{review.comments}"
                    </p>

                    <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                        <div>
                            <h4 className="font-playfair font-bold text-lg text-[#2B2B2B]">{review.name}</h4>
                            <div className="flex items-center text-xs text-gray-400 mt-1 font-inter">
                                <Calendar size={12} className="mr-1" />
                                {new Date(review.feedback_date).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}

export function ReviewsSection() {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const handleSuccess = () => {
        setIsFormOpen(false);
        setRefreshTrigger(prev => prev + 1);
    };

    return (
        <section className="py-32 bg-[#FAF7F2]">
            <div className="max-w-[1200px] mx-auto px-8">
                <div className="text-center mb-16">
                    <h2 className="text-[#2B2B2B] mb-4" style={{ fontSize: '48px', fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                        Review by our guests
                    </h2>
                    <p className="text-[#6B6B6B]" style={{ fontSize: '16px', fontFamily: 'var(--font-inter)' }}>
                        Understand guest expectations and experiences
                    </p>
                </div>

                <div className="max-w-[1000px] mx-auto">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.1339103023747!2d88.47881269999999!3d22.7232636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f8a14bffffffff%3A0xf73d0573971a22f!2sHOME%20AWAY%20TOURS%20N%20TREKS!5e0!3m2!1sen!2sin!4v1767096381371!5m2!1sen!2sin"
                        width="100%"
                        height="500"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>

                <ReviewsList refreshTrigger={refreshTrigger} />

                <div className="flex justify-center mt-12 gap-4">
                    <Link href="/reviews">
                        <button className="px-8 py-4 border-2 border-[#6F7F63] text-[#6F7F63] hover:bg-[#6F7F63] hover:text-[#FAF7F2] transition-all rounded-sm cursor-pointer" style={{ fontSize: '16px', fontFamily: 'var(--font-inter)', fontWeight: 500 }}>
                            View All Reviews
                        </button>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="px-8 py-4 bg-[#6F7F63] text-white hover:bg-[#5a6b4f] transition-all rounded-sm cursor-pointer flex items-center gap-2 shadow-lg shadow-[#6F7F63]/20"
                        style={{ fontSize: '16px', fontFamily: 'var(--font-inter)', fontWeight: 500 }}
                    >
                        <MessageSquarePlus size={18} />
                        Write a Review
                    </button>
                </div>
            </div>

            {isFormOpen && (
                <ReviewForm
                    onClose={() => setIsFormOpen(false)}
                    onSuccess={handleSuccess}
                />
            )}
        </section>
    );
}
