'use client';

import React from 'react';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { AnimatedSection, AnimatedImage, StaggeredContent, StaggerItem } from '../../../components/animations';
import { ReviewsSection } from '../../../components/ReviewsSection';

export default function Madagascar() {
    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <Header />

            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1609137144813-7d9921338f24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/50"></div>
                </div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-8 text-left">
                    <div className="max-w-[800px]">
                        <h1 className="text-[#FAF7F2] mb-6 text-4xl md:text-5xl lg:text-[72px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400, lineHeight: '1.1', letterSpacing: '-0.02em' }}>
                            Wonders of Madagascar
                        </h1>

                        <p className="text-[#EFE7DC] leading-relaxed text-lg md:text-2xl" style={{ fontFamily: 'var(--font-inter)', fontWeight: 300 }}>
                            Tour Duration: 10 Nights 11 Days
                        </p>
                    </div>
                </div>
            </section>

            {/* Tour Overview Section */}
            <AnimatedSection direction="bottom">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="text-center mb-10 md:mb-20">
                            <h2 className="text-[#2B2B2B] mb-8 text-3xl md:text-5xl" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                DISCOVER MADAGASCAR
                            </h2>

                            <p className="text-[#2B2B2B] leading-relaxed mb-6 max-w-[900px] mx-auto text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                DISCOVER MADAGASCAR is a comprehensive journey through one of the world's most unique biodiversity hotspots, offering extraordinary wildlife encounters, pristine beaches, and endemic species found nowhere else on Earth.
                            </p>

                            <p className="text-[#6B6B6B] leading-relaxed mb-6 max-w-[900px] mx-auto text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                This island nation has evolved in isolation for 88 million years, creating an ecological wonderland where 90% of wildlife exists nowhere else on the planet.
                            </p>

                            <p className="text-[#6B6B6B] leading-relaxed max-w-[900px] mx-auto text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                Perfect for nature lovers, photographers, and families seeking authentic wildlife experiences and tropical paradise.
                            </p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Lemurs & Wildlife Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                            <div className="order-2 md:order-1">
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4" style={{ fontSize: '12px', fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Endemic Wildlife
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-5xl" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Kingdom of Lemurs
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Madagascar is home to over 100 species of lemurs, from the tiny mouse lemur to the striking ring-tailed lemur and the haunting indri with its whale-like calls. These remarkable primates are found nowhere else on Earth.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Visit Andasibe-Mantadia National Park and Ranomafana National Park to observe lemurs in their natural rainforest habitat, along with chameleons, fossas, and countless endemic bird species.
                                </p>
                            </div>

                            <div className="order-1 md:order-2">
                                <AnimatedImage>
                                    <img
                                        src="https://images.unsplash.com/photo-1551316679-9c6ae9dec224?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Lemurs in Madagascar"
                                        className="w-full h-[300px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Baobab Avenue Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                            <div>
                                <AnimatedImage>
                                    <img
                                        src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Avenue of the Baobabs"
                                        className="w-full h-[300px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4" style={{ fontSize: '12px', fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Iconic Landscapes
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-5xl" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Avenue of the Baobabs
                                </h2 >

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Witness one of Madagascar's most photographed locations. Ancient baobab trees, some over 800 years old, line this dirt road creating a surreal landscape especially magical at sunrise and sunset.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    These majestic trees, reaching up to 30 meters tall, stand as natural monuments to Madagascar's unique flora and timeless beauty.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Tsingy de Bemaraha Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                            <div className="order-2 md:order-1">
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4" style={{ fontSize: '12px', fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Natural Wonders
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-5xl" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Tsingy de Bemaraha
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Explore the otherworldly limestone karst formations of Tsingy de Bemaraha, a UNESCO World Heritage Site. Navigate through razor-sharp pinnacles, suspended bridges, and hidden canyons in this geological marvel.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    This "stone forest" supports unique ecosystems and endemic species that have adapted to life among the dramatic limestone needles.
                                </p>
                            </div>

                            <div className="order-1 md:order-2">
                                <AnimatedImage>
                                    <img
                                        src="https://images.unsplash.com/photo-1535338623859-40e1b1616989?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Tsingy formations"
                                        className="w-full h-[300px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Beaches & Islands Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                            <div>
                                <AnimatedImage>
                                    <img
                                        src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Madagascar beaches"
                                        className="w-full h-[300px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4" style={{ fontSize: '12px', fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Coastal Paradise
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-5xl" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Pristine Beaches & Islands
                                </h2 >

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Discover Madagascar's stunning coastline with pristine white-sand beaches, turquoise waters, and world-class diving. Visit Nosy Be, the perfume island, or relax on the remote beaches of Ifaty and Anakao.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Snorkel among coral reefs, spot humpback whales during migration season, and experience the perfect blend of wildlife adventure and tropical relaxation.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Call to Action Section */}
            <AnimatedSection direction="bottom">
                <section className="relative h-[600px] w-full flex items-center justify-center">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: `url('https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                        }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
                    </div>

                    <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-8 w-full">
                        <div className="max-w-[600px]">
                            <h2 className="text-[#FAF7F2] mb-5 text-4xl md:text-[52px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400, lineHeight: '1.2' }}>
                                GET QUOTATION
                            </h2>

                            <p className="text-[#EFE7DC] leading-relaxed mb-10 text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.7' }}>
                                Contact us to plan your extraordinary Madagascar adventure through unique wildlife, dramatic landscapes, and pristine beaches.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="px-8 py-4 bg-[#6F7F63] text-[#FAF7F2] hover:bg-[#5f6e55] transition-all rounded-sm shadow-lg hover:shadow-xl cursor-pointer" style={{ fontSize: '16px', fontFamily: 'var(--font-inter)', fontWeight: 500 }}>
                                    Get Quotation
                                </button>

                                <button className="px-8 py-4 border-2 border-[#FAF7F2] text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#2B2B2B] transition-all rounded-sm cursor-pointer" style={{ fontSize: '16px', fontFamily: 'var(--font-inter)', fontWeight: 500 }}>
                                    Contact Us
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Tour Diary Section */}
            {/* <AnimatedSection direction="bottom">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="text-center">
                            <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-5xl" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                OUR TOUR DIARY
                            </h2>

                            <p className="text-[#6B6B6B] max-w-[600px] mx-auto text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                Currently we don't have any tour destination images in this category.
                            </p>
                        </div>
                    </div>
                </section>
            </AnimatedSection> */}

            {/* You May Also Like Section */}
            <AnimatedSection direction="bottom">
                <section
                    className="py-16 md:py-40"
                    style={{
                        background: 'linear-gradient(135deg, #D4E8CE 0%, #B8D4A8 100%)'
                    }}
                >
                    <div className="max-w-[800px] mx-auto px-4 md:px-8 text-center">
                        <p className="text-[#6F7F63] uppercase tracking-wider mb-5" style={{ fontSize: '12px', fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                            Explore More
                        </p>

                        <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[52px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                            You May Also Like
                        </h2>

                        <p className="text-[#6B6B6B] leading-relaxed max-w-[650px] mx-auto text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                            Discover more incredible destinations across Southern Africa. From South Africa's diverse landscapes to Zambia's pristine wilderness, explore unforgettable adventures.
                        </p>
                    </div>
                </section>
            </AnimatedSection>

            <ReviewsSection />
            <Footer />
        </div>
    );
}
