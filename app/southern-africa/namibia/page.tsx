'use client';

import React from 'react';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { AnimatedSection, AnimatedImage, StaggeredContent, StaggerItem } from '../../../components/animations';
import { ReviewsSection } from '../../../components/ReviewsSection';

export default function Namibia() {
    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <Header />

            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                    }}
                >
                    <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-black/50"></div>
                </div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-8 text-left">
                    <div className="max-w-[800px]">
                        <h1 className="text-[#FAF7F2] mb-6 text-4xl md:text-6xl lg:text-[72px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400, lineHeight: '1.1', letterSpacing: '-0.02em' }}>
                            Wonders of Namibia
                        </h1>

                        <p className="text-[#EFE7DC] leading-relaxed text-xl md:text-2xl" style={{ fontFamily: 'var(--font-inter)', fontWeight: 300 }}>
                            Tour Duration: 8 Nights 9 Days
                        </p>
                    </div>
                </div>
            </section>

            {/* Tour Overview Section */}
            <AnimatedSection direction="bottom">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="text-center mb-12 md:mb-20">
                            <h2 className="text-[#2B2B2B] mb-6 md:mb-8 text-3xl md:text-5xl" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                BEST OF NAMIBIA
                            </h2>

                            <p className="text-[#2B2B2B] leading-relaxed mb-6 max-w-[900px] mx-auto text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                BEST OF NAMIBIA is perfect and attractions-packed tour taking you across Namibia, offering some of the best scenic, wildlife and ethnic experiences.
                            </p>

                            <p className="text-[#6B6B6B] leading-relaxed mb-6 max-w-[900px] mx-auto text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                Tour may be individually tailor-adjusted providing mixed accommodation, and parts of the tour may be booked as a fly-in safari.
                            </p>

                            <p className="text-[#6B6B6B] leading-relaxed max-w-[900px] mx-auto text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                Travel partners/couples, small groups, or families with children are welcome.
                            </p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Scenic Landscapes Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <AnimatedSection direction="right" delay={0.2}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                                        Desert Wonders
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-5xl" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                        Namib Desert & Sossusvlei
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                        Experience the world's oldest desert and its iconic red sand dunes. Watch sunrise over Deadvlei's ancient trees, surrounded by towering dunes that reach over 300 meters high.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-relaxed text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                        The ever-changing colors of the dunes, from burnt orange to deep crimson, create one of nature's most spectacular displays.
                                    </p>
                                </div>
                            </AnimatedSection>

                            <AnimatedImage delay={0.2}>
                                <img
                                    src="https://images.unsplash.com/photo-1582560475093-ba66accbc424?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                    alt="Sossusvlei dunes"
                                    className="w-full h-[300px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                />
                            </AnimatedImage>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Wildlife Experience Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div className="order-2 md:order-1">
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1549366021-9f761d450615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Etosha wildlife"
                                        className="w-full h-[300px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div className="order-1 md:order-2">
                                <AnimatedSection direction="left" delay={0.3}>
                                    <div>
                                        <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                                            Wildlife Safari
                                        </p>

                                        <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-5xl" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                            Etosha National Park
                                        </h2>

                                        <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                            Discover one of Africa's premier wildlife destinations. The vast Etosha Pan attracts countless animals to its waterholes, offering exceptional game viewing opportunities throughout the day.
                                        </p>

                                        <p className="text-[#6B6B6B] leading-relaxed text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                            Witness elephants, lions, rhinos, and diverse antelope species against the backdrop of Namibia's unique landscapes.
                                        </p>
                                    </div>
                                </AnimatedSection>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Cultural Heritage Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <AnimatedSection direction="right" delay={0.3}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                                        Tour Itinerary
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-5xl" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                        Namibia 8 Nights 9 Days
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                        1 Night Windhoek - 2 Nights Sossusvlei - 2 Nights Swakopmund - 2 Nights Etosha - 1 Night North of Windhoek
                                    </p>
                                </div>
                            </AnimatedSection>

                            <AnimatedImage delay={0.2}>
                                <div>
                                    <img
                                        src="https://images.unsplash.com/photo-1516426122078-c23e76319801?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Namibian culture"
                                        className="w-full h-[300px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </div>
                            </AnimatedImage>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Skeleton Coast Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div className="order-2 md:order-1">
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1450641628101-d523520a5242?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                        alt="Skeleton Coast"
                                        className="w-full h-[300px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div className="order-1 md:order-2">
                                <AnimatedSection direction="left" delay={0.3}>
                                    <div>
                                        <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                                            Coastal Adventures
                                        </p>

                                        <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-5xl" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                            Skeleton Coast & Swakopmund
                                        </h2>

                                        <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                            Explore the hauntingly beautiful Skeleton Coast, where the desert meets the Atlantic Ocean. Visit Swakopmund, Namibia's charming coastal town with its German colonial architecture.
                                        </p>

                                        <p className="text-[#6B6B6B] leading-relaxed text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                            Discover shipwrecks, seal colonies, and the stark beauty of this remote coastline.
                                        </p>
                                    </div>
                                </AnimatedSection>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Call to Action Section */}
            <section className="relative h-[500px] md:h-[600px] w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                    }}
                >
                    <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-transparent"></div>
                </div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-8 w-full">
                    <AnimatedSection direction="bottom">
                        <div className="max-w-[600px]">
                            <h2 className="text-[#FAF7F2] mb-5 text-4xl md:text-[52px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400, lineHeight: '1.2' }}>
                                GET QUOTATION
                            </h2>

                            <p className="text-[#EFE7DC] leading-relaxed mb-10 text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.7' }}>
                                Contact us to plan your perfect Namibian adventure through dramatic landscapes, incredible wildlife, and authentic cultural experiences.
                            </p>

                            <div className="flex flex-col md:flex-row gap-4">
                                <button className="px-8 py-4 bg-[#6F7F63] text-[#FAF7F2] hover:bg-[#5f6e55] transition-all rounded-sm shadow-lg hover:shadow-xl cursor-pointer text-base font-medium" style={{ fontFamily: 'var(--font-inter)' }}>
                                    Get Quotation
                                </button>

                                <button className="px-8 py-4 border-2 border-[#FAF7F2] text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#2B2B2B] transition-all rounded-sm cursor-pointer text-base font-medium" style={{ fontFamily: 'var(--font-inter)' }}>
                                    Contact Us
                                </button>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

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
                    className="py-20 md:py-40"
                    style={{
                        background: 'linear-gradient(135deg, #D4E8CE 0%, #B8D4A8 100%)'
                    }}
                >
                    <div className="max-w-[800px] mx-auto px-4 md:px-8 text-center">
                        <p className="text-[#6F7F63] uppercase tracking-wider mb-5 text-xs font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                            Explore More
                        </p>

                        <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[52px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                            You May Also Like
                        </h2>

                        <p className="text-[#6B6B6B] leading-relaxed max-w-[650px] mx-auto text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                            Discover more incredible safari destinations across Southern Africa. From Botswana's Okavango Delta to South Africa's diverse landscapes, explore unforgettable adventures.
                        </p>
                    </div>
                </section>
            </AnimatedSection>

            <ReviewsSection />

            <Footer />
        </div>
    );
}
