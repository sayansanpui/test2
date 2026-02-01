'use client';

import React from 'react';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { AnimatedSection, AnimatedImage, StaggeredContent, StaggerItem } from '../../../components/animations';
import { ReviewsSection } from '../../../components/ReviewsSection';

export default function Botswana() {
    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <Header />

            {/* Hero Section */}
            <section className="relative h-[80vh] md:h-screen w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://brookebeyond.com/wp-content/uploads/2017/10/IMG_2166.jpg')`
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/50"></div>
                </div>

                <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 md:px-8 text-left">
                    <div className="max-w-[800px]">
                        <h1 className="text-[#FAF7F2] mb-6 text-4xl md:text-7xl font-normal leading-tight tracking-tight" style={{ fontFamily: 'var(--font-playfair-display)' }}>
                            Victoria Falls and Botswana Safari
                        </h1>

                        <p className="text-[#EFE7DC] leading-relaxed text-lg md:text-2xl font-light" style={{ fontFamily: 'var(--font-inter)' }}>
                            Tour Duration: 6 Nights 7 Days
                        </p>
                    </div>
                </div>
            </section>

            {/* Tour Overview Section */}
            <AnimatedSection direction="bottom">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="text-center mb-12 md:mb-20">
                            <p className="text-[#6F7F63] uppercase tracking-wider mb-6 md:mb-8 text-xs md:text-sm font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                                ITINERARY: 6 NIGHTS 7 DAYS
                            </p>

                            <p className="text-[#2B2B2B] leading-relaxed text-base md:text-xl" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                Itinerary Flow : Maun to CKGR Khwai 3 Nights – Kasane 3 Night (Victoria Falls visit)
                            </p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 1 Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                            <div className="order-2 md:order-1">
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                                    Day 1
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px] font-normal" style={{ fontFamily: 'var(--font-playfair-display)' }}>
                                    CKGR – Central Kalahari
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Immediate upon arrival start from Maun for CKGR at 13:00 hrs and reach by 19:00 hrs to the campsite. Lunch to be served inside car.
                                </p>
                            </div>

                            <div className="order-1 md:order-2">
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Central Kalahari Game Reserve"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 2 Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-24 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                            <div>
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1511185307590-3c29c11275ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2FsYWhhcml8ZW58MHx8MHx8fDA%3D"
                                        alt="Game drive in Central Kalahari"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                                    Day 2
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px] font-normal" style={{ fontFamily: 'var(--font-playfair-display)' }}>
                                    CKGR – Central Kalahari
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Whole day inside CKGR. Early morning game drive starting at 5:30 AM to 9:30 AM. After lunch and relaxation start again for game drive at 4PM till 7PM. Night stay in camp.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 3 Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                            <div className="order-2 md:order-1">
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                                    Day 3
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px] font-normal" style={{ fontFamily: 'var(--font-playfair-display)' }}>
                                    CKGR – Central Kalahari
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Whole day inside CKGR. Early morning game drive starting at 5:30 AM to 9:30 AM. After lunch and relaxation start again for game drive at 4PM till 7PM. Night stay in camp.
                                </p>
                            </div>

                            <div className="order-1 md:order-2">
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1564760055775-d63b17a55c44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Wildlife in Kalahari"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 4 Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-24 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                            <div>
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1549366021-9f761d450615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Journey to Kasane"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                                    Day 4
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px] font-normal" style={{ fontFamily: 'var(--font-playfair-display)' }}>
                                    Kasane
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    After early morning breakfast start for Kasane at 06:00 hrs. On the way take lunch at Nata and reach Kasane by 18:00 hrs.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 5 Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                            <div className="order-2 md:order-1">
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                                    Day 5
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px] font-normal" style={{ fontFamily: 'var(--font-playfair-display)' }}>
                                    Kasane
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    In Kasane (morning game drive (2 hours) inside park followed by afternoon boat drive (2 hours) in the river.
                                </p>
                            </div>

                            <div className="order-1 md:order-2">
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1551316679-9c6ae9dec224?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Chobe River boat safari"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 6 Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-24 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                            <div>
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1621414050345-53db43f7e7ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Victoria Falls"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                                    Day 6
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px] font-normal" style={{ fontFamily: 'var(--font-playfair-display)' }}>
                                    Kasane – Victoria Falls - Kasane
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Early morning (5AM) start for Victoria falls, return around 2 PM. Start at 16:00 hrs for afternoon game ride inside the park and come back by 18:00 hrs.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 7 Section */}
            <AnimatedSection direction="bottom">
                <section className="py-16 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="text-center">
                            <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                                Day 7
                            </p>

                            <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px] font-normal" style={{ fontFamily: 'var(--font-playfair-display)' }}>
                                Depart Kasane
                            </h2>

                            <p className="text-[#2B2B2B] leading-relaxed max-w-[700px] mx-auto text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                Marketing in Kasane, take lunch and catch flight from Kasane to Johannesburg at 14:00 hrs.
                            </p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Accommodation Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                            <div>
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Mobile camping in Botswana"
                                        className="w-full h-[300px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                                    Accommodation
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-5xl font-normal" style={{ fontFamily: 'var(--font-playfair-display)' }}>
                                    Accommodation :
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    CKGR mobile tent
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Kasane Chobe mobile tent
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Call to Action Section */}
            <AnimatedSection direction="bottom">
                <section className="relative h-[400px] md:h-[600px] w-full flex items-center justify-center">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: `url('https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                        }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
                    </div>

                    <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="max-w-[600px]">
                            <h2 className="text-[#FAF7F2] mb-5 text-3xl md:text-[52px] font-normal leading-tight" style={{ fontFamily: 'var(--font-playfair-display)' }}>
                                Ready to Explore Botswana?
                            </h2>

                            <p className="text-[#EFE7DC] leading-relaxed mb-8 md:mb-10 text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.7' }}>
                                Contact us to plan your unforgettable journey through Botswana's wilderness and Victoria Falls.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="px-8 py-4 bg-[#6F7F63] text-[#FAF7F2] hover:bg-[#5f6e55] transition-all rounded-sm shadow-lg hover:shadow-xl cursor-pointer text-base font-medium" style={{ fontFamily: 'var(--font-inter)' }}>
                                    Get Quotation
                                </button>

                                <button className="px-8 py-4 border-2 border-[#FAF7F2] text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#2B2B2B] transition-all rounded-sm cursor-pointer text-base font-medium" style={{ fontFamily: 'var(--font-inter)' }}>
                                    Contact Us
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Reviews Section */}
            <AnimatedSection direction="bottom">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="text-center mb-10 md:mb-16">
                            <h2 className="text-[#2B2B2B] mb-4 text-3xl md:text-5xl font-normal" style={{ fontFamily: 'var(--font-playfair-display)' }}>
                                Traveler Experiences
                            </h2>
                        </div>

                        <div className="max-w-[800px] mx-auto">
                            <blockquote className="text-center">
                                <p className="text-[#2B2B2B] leading-relaxed mb-6 text-lg md:text-xl italic font-normal" style={{ fontFamily: 'var(--font-playfair-display)', lineHeight: '1.7' }}>
                                    "The Central Kalahari Game Reserve offered an authentic wilderness experience unlike anywhere else. The vast open spaces, incredible wildlife encounters, and mobile camping made this journey truly special. Combining it with Victoria Falls was the perfect finale to our Botswana adventure."
                                </p>

                                <footer className="text-[#6B6B6B] text-sm md:text-base" style={{ fontFamily: 'var(--font-inter)' }}>
                                    — Safari Explorer
                                </footer>
                            </blockquote>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* You May Also Like Section */}
            <AnimatedSection direction="bottom">
                <section
                    className="py-16 md:py-40"
                    style={{
                        background: 'linear-gradient(135deg, #D4E8CE 0%, #B8D4A8 100%)'
                    }}
                >
                    <div className="max-w-[800px] mx-auto px-4 md:px-8 text-center">
                        <p className="text-[#6F7F63] uppercase tracking-wider mb-5 text-xs font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                            Explore More
                        </p>

                        <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[52px] font-normal" style={{ fontFamily: 'var(--font-playfair-display)' }}>
                            You May Also Like
                        </h2>

                        <p className="text-[#6B6B6B] leading-relaxed max-w-[650px] mx-auto text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                            Discover more incredible safari destinations across Southern Africa. From Zimbabwe's Hwange to Zambia's South Luangwa, explore unforgettable wilderness adventures.
                        </p>
                    </div>
                </section>
            </AnimatedSection>

            <ReviewsSection />
            <Footer />
        </div>
    );
}
