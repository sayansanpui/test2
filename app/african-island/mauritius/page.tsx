'use client';

import React from 'react';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { AnimatedSection, AnimatedImage, StaggeredContent, StaggerItem } from '../../../components/animations';
import { ReviewsSection } from '../../../components/ReviewsSection';

export default function Mauritius() {
    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <Header />

            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1507187632231-5beb21a654a2?q=80&w=1201&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`
                    }}
                >
                    <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-black/50"></div>
                </div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-8 text-left">
                    <div className="max-w-[800px]">
                        <h1 className="text-[#FAF7F2] mb-6 text-5xl md:text-6xl lg:text-[72px] font-playfair font-normal leading-[1.1] tracking-[-0.02em]">
                            Incredible Mauritius
                        </h1>

                        <p className="text-[#EFE7DC] leading-relaxed text-lg md:text-2xl font-inter font-light">
                            Tour Duration: 5 Nights 6 Days
                        </p>
                    </div>
                </div>
            </section>

            {/* Tour Overview Section */}
            <AnimatedSection direction="bottom">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="text-center mb-12 md:mb-20">
                            <p className="text-[#2B2B2B] leading-[1.8] mb-6 max-w-[900px] mx-auto text-base md:text-[18px] font-inter">
                                Mauritius is a remote relaxation hub within the sparkling blue waters of the Indian Ocean. First discovered by Arab sailors in the ninth century, its postcard-perfect beaches, diverse wildlife and fresh seafood have attracted visitors back ever since. The island provides endless ways to relax, but if you're after something adventurous then you won't be left wanting.
                            </p>

                            <p className="text-[#6B6B6B] leading-[1.8] mb-6 max-w-[900px] mx-auto text-base md:text-[18px] font-inter">
                                The surrounding waters are a playground for kitesurfing, speedboating and water skiing. The intense blue waters are perfect for snorkelling and scuba diving amongst the abundant marine life and coral reef. The fun continues on dry land, where you can enjoy rock climbing, canyoning or a tour of the Moka mountains by quad bike, 4x4 or on horseback.
                            </p>

                            <p className="text-[#6B6B6B] leading-[1.8] mb-6 max-w-[900px] mx-auto text-base md:text-[18px] font-inter">
                                Mauritius is also a paradise for the palate, offering exotic dishes such as deer curry and roasted wild boar. Beachside shacks serve fish fresh off the boats, while other street food vendors offer coconut water and delicious fruit covered in chili and sugar.
                            </p>

                            <p className="text-[#6B6B6B] leading-[1.8] max-w-[900px] mx-auto text-base md:text-[18px] font-inter">
                                Accommodation ranges from luxury beachfront hotels to cosy guest houses, with choices scattered all over the island. You'll also find a good selection of seaside villas and apartments.
                            </p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Beach Paradise Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedSection direction="left" delay={0.3}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Beach Paradise
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Postcard-Perfect Beaches
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        Discover pristine white-sand beaches framed by turquoise lagoons and swaying palm trees. From the bustling shores of Grand Baie to the secluded beauty of Le Morne, Mauritius offers the perfect beach for every traveler.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Relax under the tropical sun, take romantic sunset walks, or simply unwind with the gentle sound of waves lapping at the shore.
                                    </p>
                                </div>
                            </AnimatedSection>

                            <AnimatedImage delay={0.2}>
                                <img
                                    src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                    alt="Mauritius beaches"
                                    className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                />
                            </AnimatedImage>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Water Sports Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedImage delay={0.2}>
                                <img
                                    src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                    alt="Water sports in Mauritius"
                                    className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                />
                            </AnimatedImage>

                            <AnimatedSection direction="left" delay={0.3}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Adventure Activities
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Water Sports Paradise
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        The surrounding waters are a playground for kitesurfing, speedboating and water skiing. The intense blue waters are perfect for snorkelling and scuba diving amongst the abundant marine life and coral reef.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Explore vibrant underwater worlds, swim with dolphins, or try your hand at deep-sea fishing in the Indian Ocean's rich waters.
                                    </p>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Land Adventures Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedSection direction="left" delay={0.3}>
                                <div className="order-last lg:order-first">
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Land Exploration
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Mountain & Nature Adventures
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        The fun continues on dry land, where you can enjoy rock climbing, canyoning or a tour of the Moka mountains by quad bike, 4x4 or on horseback.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Explore lush botanical gardens, hike to stunning waterfalls, or visit the iconic Seven Colored Earths geological formation in Chamarel.
                                    </p>
                                </div>
                            </AnimatedSection>
                            <AnimatedImage delay={0.2}>
                                <div>
                                    <img
                                        src="https://images.unsplash.com/photo-1516426122078-c23e76319801?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Mauritius mountains"
                                        className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </div>
                            </AnimatedImage>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Culinary Experience Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedImage delay={0.2}>
                                <img
                                    src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                    alt="Mauritius cuisine"
                                    className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                />
                            </AnimatedImage>

                            <AnimatedSection direction="left" delay={0.3}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Culinary Delights
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Paradise for the Palate
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        Mauritius is also a paradise for the palate, offering exotic dishes such as deer curry and roasted wild boar. Beachside shacks serve fish fresh off the boats, while other street food vendors offer coconut water and delicious fruit covered in chili and sugar.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Experience the fusion of Indian, Chinese, African, and European cuisines that creates Mauritius's unique and flavorful culinary identity.
                                    </p>
                                </div>
                            </AnimatedSection>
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
                        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-transparent"></div>
                    </div>

                    <div className="relative z-10 max-w-[1200px] mx-auto px-8 w-full">
                        <div className="max-w-[600px]">
                            <h2 className="text-[#FAF7F2] mb-5 text-4xl md:text-[52px] font-playfair font-normal leading-[1.2]">
                                GET QUOTATION
                            </h2>

                            <p className="text-[#EFE7DC] leading-[1.7] mb-10 text-lg md:text-[18px] font-inter">
                                Contact us to plan your incredible Mauritius getaway filled with pristine beaches, exciting adventures, and unforgettable experiences.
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

            {/* Tour Diary Section */}
            {/* <AnimatedSection direction="bottom">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="text-center">
                            <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                OUR TOUR DIARY
                            </h2>

                            <p className="text-[#6B6B6B] max-w-[600px] mx-auto text-base md:text-[18px] font-inter leading-[1.8]">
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
                    <div className="max-w-[800px] mx-auto px-8 text-center">
                        <p className="text-[#6F7F63] uppercase tracking-wider mb-5 text-xs font-inter font-semibold">
                            Explore More
                        </p>

                        <h2 className="text-[#2B2B2B] mb-6 text-4xl md:text-[52px] font-playfair font-normal">
                            You May Also Like
                        </h2>

                        <p className="text-[#6B6B6B] leading-[1.8] max-w-[650px] mx-auto text-base md:text-[18px] font-inter">
                            Discover more incredible island destinations. From Seychelles' granite islands to Madagascar's unique biodiversity, explore unforgettable tropical adventures.
                        </p>
                    </div>
                </section>
            </AnimatedSection>

            <ReviewsSection />
            <Footer />
        </div>
    );
}
