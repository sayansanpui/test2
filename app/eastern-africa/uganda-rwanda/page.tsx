'use client';

import React from 'react';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { AnimatedSection, AnimatedImage, StaggeredContent, StaggerItem } from '../../../components/animations';
import { ReviewsSection } from '../../../components/ReviewsSection';

export default function Uganda() {
    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <Header />

            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1564760055775-d63b17a55c44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/50"></div>
                </div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-8 text-left">
                    <div className="max-w-[800px]">
                        <h1 className="text-[#FAF7F2] mb-6 text-5xl md:text-6xl lg:text-[72px] font-playfair font-normal leading-[1.1] tracking-[-0.02em]">
                            Uganda & Rwanda Gorilla Discovery
                        </h1>

                        <p className="text-[#EFE7DC] leading-relaxed text-lg md:text-2xl font-inter font-light">
                            Tour Duration: 9 Nights 10 Days
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content Section */}
            <AnimatedSection direction="bottom">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedImage delay={0.2}>
                                <div className="overflow-hidden rounded-sm shadow-2xl">
                                    <img
                                        src="https://plus.unsplash.com/premium_photo-1666550233540-684140eec17f?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                        alt="Mountain gorilla in Uganda"
                                        className="w-full h-[350px] md:h-[600px] object-cover hover:scale-105 transition-transform duration-700"
                                    />
                                </div>
                            </AnimatedImage>

                            <div>
                                <div className="space-y-6">
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[18px] font-inter">
                                        South Africa's blend of rugged beauty and iconic wildlife makes for a wonderful family adventure.
                                    </p>

                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[18px] font-inter">
                                        Visit South Africa for a holiday that the whole family will love, filled with adventure, relaxation and self-discovery. Play wildlife bingo as you go on safari in famous parks, and encounter lions, Cape buffalo, elephants, rhinos, leopards, small antelopes and more. Explore regions of quiet beauty, and relax by the beach, and create memories you'll share around the dinner table for decades to come.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Wildlife Experience Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                    Wildlife Encounters
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                    Gorilla Trekking Experience
                                </h2>

                                <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                    Experience the thrill of encountering mountain gorillas in their natural habitat. Track these magnificent creatures through the lush forests of Uganda and Rwanda for an unforgettable wildlife adventure.
                                </p>

                                <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                    Our expert guides will lead you through pristine wilderness, where you'll witness gorilla families in their daily routines, creating memories that last a lifetime.
                                </p>
                            </div>

                            <div className="order-first lg:order-last">
                                <AnimatedImage delay={0.2}>
                                    <div className="overflow-hidden rounded-sm shadow-2xl">
                                        <img
                                            src="https://images.unsplash.com/photo-1551316679-9c6ae9dec224?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                            alt="Gorilla trekking in Uganda"
                                            className="w-full h-[350px] md:h-[550px] object-cover hover:scale-105 transition-transform duration-700"
                                        />
                                    </div>
                                </AnimatedImage>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Natural Beauty Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <div>
                                <AnimatedImage delay={0.2}>
                                    <div className="overflow-hidden rounded-sm shadow-2xl">
                                        <img
                                            src="https://images.unsplash.com/photo-1589553416260-f586c8f1514f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                            alt="Ugandan landscape"
                                            className="w-full h-[350px] md:h-[550px] object-cover hover:scale-105 transition-transform duration-700"
                                        />
                                    </div>
                                </AnimatedImage>
                            </div>

                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                    Natural Wonders
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                    Uganda's Diverse Landscapes
                                </h2>

                                <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                    From the misty mountains of Bwindi to the sprawling savannas and lush rainforests, Uganda offers incredible biodiversity and stunning natural beauty at every turn.
                                </p>

                                <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                    Discover pristine lakes, cascading waterfalls, and diverse ecosystems that make Uganda truly the Pearl of Africa.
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
                            backgroundImage: `url('https://images.unsplash.com/photo-1549366021-9f761d450615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                        }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
                    </div>

                    <div className="relative z-10 max-w-[1200px] mx-auto px-8 w-full">
                        <div className="max-w-[600px]">
                            <h2 className="text-[#FAF7F2] mb-5 text-4xl md:text-[52px] font-playfair font-normal leading-[1.2]">
                                Ready to Discover Uganda?
                            </h2>

                            <p className="text-[#EFE7DC] leading-[1.7] mb-10 text-lg md:text-[18px] font-inter">
                                Contact us to plan your gorilla trekking adventure and explore the incredible beauty of Uganda and Rwanda.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="w-full sm:w-auto px-8 py-4 bg-[#6F7F63] text-[#FAF7F2] hover:bg-[#5f6e55] transition-all rounded-sm shadow-lg hover:shadow-xl cursor-pointer text-base font-inter font-medium">
                                    Get Quotation
                                </button>

                                <button className="w-full sm:w-auto px-8 py-4 border-2 border-[#FAF7F2] text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#2B2B2B] transition-all rounded-sm cursor-pointer text-base font-inter font-medium">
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
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-[#2B2B2B] mb-4 text-3xl md:text-[48px] font-playfair font-normal">
                                Traveler Experiences
                            </h2>
                        </div>

                        <div className="max-w-[800px] mx-auto">
                            <blockquote className="text-center">
                                <p className="text-[#2B2B2B] leading-[1.7] mb-6 text-xl md:text-[20px] font-playfair font-normal italic">
                                    "Seeing mountain gorillas in their natural habitat was the most profound wildlife experience of my life. Uganda's beauty exceeded all expectations."
                                </p>

                                <footer className="text-[#6B6B6B] text-sm md:text-[15px] font-inter">
                                    — Safari Traveler
                                </footer>
                            </blockquote>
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
                    <div className="max-w-[800px] mx-auto px-8 text-center">
                        <p className="text-[#6F7F63] uppercase tracking-wider mb-5 text-xs font-inter font-semibold">
                            Explore More
                        </p>

                        <h2 className="text-[#2B2B2B] mb-6 text-4xl md:text-[52px] font-playfair font-normal">
                            You May Also Like
                        </h2>

                        <p className="text-[#6B6B6B] leading-[1.8] max-w-[650px] mx-auto text-base md:text-[18px] font-inter">
                            Discover more incredible safari destinations across East Africa. From Kenya's Masai Mara to Tanzania's Serengeti, explore unforgettable wildlife adventures.
                        </p>
                    </div>
                </section>
            </AnimatedSection>

            <ReviewsSection />
            <Footer />
        </div>
    );
}
