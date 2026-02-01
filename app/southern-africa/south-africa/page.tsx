'use client';

import React from 'react';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { AnimatedSection, AnimatedImage } from '../../../components/animations';
import { ReviewsSection } from '../../../components/ReviewsSection';
import Link from 'next/link';

export default function SouthAfrica() {
    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <Header />

            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1484318571209-661cf29a69c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/50"></div>
                </div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-8 text-left">
                    <div className="max-w-[800px]">
                        <h1 className="text-[#FAF7F2] mb-6 text-5xl md:text-[72px] leading-tight md:leading-[1.1] tracking-tight" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                            South Africa 10 Nights 11 Days
                        </h1>

                        <p className="text-[#EFE7DC] leading-relaxed text-lg md:text-2xl" style={{ fontFamily: 'var(--font-inter)', fontWeight: 300 }}>
                            3 Nights Cape Town - 2 Nights Garden Route - 2 Nights Kruger - 2 Nights Sun City - 1 Night JNB
                        </p>
                    </div>
                </div>
            </section>

            {/* Tour Overview Section */}
            <AnimatedSection direction="bottom">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="text-center mb-10 md:mb-20">
                            <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                THE ULTIMATE SOUTH AFRICAN EXPERIENCE
                            </h2>

                            <p className="text-[#6F7F63] uppercase tracking-wider mb-8 text-sm md:text-[14px]" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                ITINERARY: 10 NIGHTS 11 DAYS
                            </p>

                            <p className="text-[#2B2B2B] leading-relaxed text-lg md:text-[20px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                Experience the best of South Africa with a diverse itinerary covering the scenic Cape Town, the lush Garden Route, the wildlife-rich Kruger National Park, the entertainment hub of Sun City, and the vibrant city of Johannesburg.
                            </p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Days 1-3: Cape Town */}
            <AnimatedSection direction="right">
                <section className="py-12 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <AnimatedSection direction="right" delay={0.2}>
                                <div className="order-2 md:order-1">
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                        Days 1 - 3
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                        Cape Town: City, Mountain & Sea
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                        Arrive in Cape Town and settle in for 3 nights. Explore the iconic Table Mountain, visit the Kirstenbosch Botanical Gardens, and tour the Cape Peninsula including seeing the penguins at Boulders Beach and the Cape of Good Hope. Enjoy the vibrant V&A Waterfront.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                        Stay: Luxury Hotel in Cape Town ~ Breakfast included
                                    </p>
                                </div>
                            </AnimatedSection>

                            <div className="order-1 md:order-2">
                                <AnimatedImage>
                                    <img
                                        src="https://images.unsplash.com/photo-1580060839134-75a5edca2e99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Cape Town Table Mountain"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Days 4-5: Garden Route */}
            <AnimatedSection direction="left">
                <section className="py-12 md:py-24 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div>
                                <AnimatedImage>
                                    <img
                                        src="https://cdn-echfg.nitrocdn.com/nyOciWJIUKdTKvcoEGnjDPgxDGoCaawL/assets/images/optimized/rev-54406f3/africasafaritrips.com/wp-content/uploads/2024/07/South-Africa_Hero-Banner-1.png"
                                        alt="Garden Route"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <AnimatedSection direction="left" delay={0.2}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                        Days 4 - 5
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                        The Scenic Garden Route
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                        Travel along the spectacular Garden Route. Spend 2 nights exploring lush forests, lagoons, and coastlines. Highlights include Knysna, the Cango Caves in Oudtshoorn, and an ostrich farm tour.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                        Stay: Garden Route Boutique Hotel ~ Breakfast included
                                    </p>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Days 6-7: Kruger National Park */}
            <AnimatedSection direction="right">
                <section className="py-12 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <AnimatedSection direction="right" delay={0.2}>
                                <div className="order-2 md:order-1">
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                        Days 6 - 7
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                        Safari in Kruger National Park
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                        Fly to the Kruger region for an unforgettable Big 5 safari experience. Enjoy morning and afternoon game drives to spot lions, leopards, elephants, rhinos, and buffalo in their natural habitat.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                        Stay: Safari Lodge ~ Full Board
                                    </p>
                                </div>
                            </AnimatedSection>

                            <div className="order-1 md:order-2">
                                <AnimatedImage>
                                    <img
                                        src="https://www.krugerpark.co.za/images/kruger-national-park-safari-lodges-fp-500x290.jpg"
                                        alt="Kruger Safari"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Days 8-9: Sun City */}
            <AnimatedSection direction="left">
                <section className="py-12 md:py-24 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div>
                                <AnimatedImage>
                                    <img
                                        src="https://media.tacdn.com/media/attractions-splice-spp-674x446/12/8e/a4/27.jpg"
                                        alt="Sun City"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <AnimatedSection direction="left" delay={0.2}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                        Days 8 - 9
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                        Sun City Resort & Entertainment
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                        Transfer to the world-famous Sun City resort. Spend 2 nights enjoying the valley of waves, golf courses, casinos, and entertainment. A perfect mix of relaxation and excitement.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                        Stay: Sun City Resort ~ Breakfast included
                                    </p>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 10: Johannesburg */}
            <AnimatedSection direction="right">
                <section className="py-12 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <AnimatedSection direction="right" delay={0.2}>
                                <div className="order-2 md:order-1">
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                        Day 10
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                        Johannesburg (JNB)
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                        Travel to Johannesburg for your final night. Discover the pulse of South Africa with a city tour, visiting sights like Constitution Hill and the Apartheid Museum.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                        Stay: Johannesburg Hotel ~ Breakfast included
                                    </p>
                                </div>
                            </AnimatedSection>

                            <div className="order-1 md:order-2">
                                <AnimatedImage>
                                    <img
                                        src="https://images.unsplash.com/photo-1577948000111-9c970dfe3743?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Johannesburg City"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 11 Section */}
            <AnimatedSection direction="bottom">
                <section className="py-12 md:py-24 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="text-center">
                            <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                Day 11
                            </p>

                            <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                Departure
                            </h2>
                            <p className="text-[#2B2B2B] leading-relaxed max-w-2xl mx-auto text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                After breakfast, transfer to O.R. Tambo International Airport for your onward flight, carrying unforgettable memories of South Africa.
                            </p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Call to Action Section */}
            <AnimatedSection direction="bottom">
                <section className="relative min-h-[500px] md:h-[600px] w-full flex items-center justify-center py-12 md:py-0">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: `url('https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                        }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
                    </div>

                    <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-8 w-full">
                        <div className="max-w-[600px]">
                            <h2 className="text-[#FAF7F2] mb-5 text-4xl md:text-[52px] leading-tight md:leading-[1.2]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                GET QUOTATION
                            </h2>

                            <p className="text-[#EFE7DC] leading-relaxed mb-8 md:mb-10 text-base md:text-[18px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.7' }}>
                                Contact us to plan your grand tour of South Africa.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link href="/contact-us" className="w-full sm:w-auto px-8 py-4 border-2 border-[#FAF7F2] text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#2B2B2B] transition-all rounded-sm cursor-pointer text-base font-inter font-medium text-center">
                                    Contact Us
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* You May Also Like Section */}
            <AnimatedSection direction="bottom">
                <section
                    className="py-20 md:py-40"
                    style={{
                        background: 'linear-gradient(135deg, #D4E8CE 0%, #B8D4A8 100%)'
                    }}
                >
                    <div className="max-w-[800px] mx-auto px-4 md:px-8 text-center">
                        <p className="text-[#6F7F63] uppercase tracking-wider mb-5 text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                            Explore More
                        </p>

                        <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[52px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                            You May Also Like
                        </h2>

                        <p className="text-[#6B6B6B] leading-relaxed max-w-[650px] mx-auto text-base md:text-[18px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                            Discover more incredible safari destinations across Southern Africa. From Botswana's Okavango Delta to Namibia's desert landscapes, explore unforgettable wildlife adventures.
                        </p>
                    </div>
                </section>
            </AnimatedSection>


            <ReviewsSection />

            <Footer />
        </div>
    );
}
