'use client';

import React from 'react';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { AnimatedSection, AnimatedImage, StaggeredContent, StaggerItem } from '../../../components/animations';
import { ReviewsSection } from '../../../components/ReviewsSection';

export default function Egypt() {
    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <Header />

            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1539768942893-daf53e448371?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/50"></div>
                </div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-8 text-left">
                    <div className="max-w-[800px]">
                        <h1 className="text-[#FAF7F2] mb-6 text-5xl md:text-6xl lg:text-[72px] font-playfair font-normal leading-[1.1] tracking-[-0.02em]">
                            Ancient Egypt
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
                                Egypt is a country linking northeast Africa with the Middle East, dating back to the time of the pharaohs. Its capital, Cairo, is home to Ottoman landmarks like Muhammad Ali Mosque and the Egyptian Museum, a treasure trove of antiquities. Nearby, Giza is the site of the iconic pyramids and Great Sphinx.
                            </p>

                            <p className="text-[#6B6B6B] leading-[1.8] mb-6 max-w-[900px] mx-auto text-base md:text-[18px] font-inter">
                                Cruise along the timeless Nile River, explore ancient temples in Luxor and Aswan, and discover the Valley of the Kings where pharaohs were laid to rest. Egypt offers a journey through 5,000 years of civilization, where every stone tells a story of ancient glory.
                            </p>

                            <p className="text-[#6B6B6B] leading-[1.8] mb-6 max-w-[900px] mx-auto text-base md:text-[18px] font-inter">
                                The Red Sea coast provides world-class diving and beach resorts, while the Western Desert offers dramatic landscapes of oases and white limestone formations. From bustling bazaars to serene desert sunsets, Egypt is a land of contrasts and timeless wonders.
                            </p>

                            <p className="text-[#6B6B6B] leading-[1.8] max-w-[900px] mx-auto text-base md:text-[18px] font-inter">
                                Accommodation ranges from luxury Nile cruise ships to historic hotels with views of the pyramids. You'll find five-star resorts along the Red Sea, boutique hotels in Cairo, and traditional options in ancient cities.
                            </p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Pyramids Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedSection direction="right" delay={0.2}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Ancient Wonders
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        The Great Pyramids of Giza
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        Stand before the last remaining wonder of the ancient world - the Great Pyramid of Giza. Built over 4,500 years ago, these magnificent structures continue to amaze visitors with their precision and scale. Explore the Sphinx, the guardian of the pyramids, and venture inside these ancient tombs.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Witness the spectacular Sound and Light Show in the evening, bringing the history of the pyramids to life against the desert night sky.
                                    </p>
                                </div>
                            </AnimatedSection>

                            <AnimatedImage delay={0.4}>
                                <img
                                    src="https://images.unsplash.com/photo-1568322445389-f64ac2515020?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                    alt="Pyramids of Giza"
                                    className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                />
                            </AnimatedImage>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Nile Cruise Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedImage delay={0.2}>
                                <img
                                    src="https://images.unsplash.com/photo-1572252009286-268acec5ca0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                    alt="Nile River cruise"
                                    className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                />
                            </AnimatedImage>

                            <AnimatedSection direction="left" delay={0.4}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        River Journey
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Nile River Cruise
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        Sail along the legendary Nile River between Luxor and Aswan, stopping at ancient temples and archaeological sites. Experience life along the river as it has been for millennia, watching farmers work the fertile banks and fishermen cast their nets.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Visit the magnificent temples of Karnak and Luxor, the Valley of the Kings, and the stunning Philae Temple. Enjoy sunset views from the deck as the golden light bathes ancient monuments.
                                    </p>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Temples Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedSection direction="right" delay={0.2}>
                                <div className="order-last lg:order-first">
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Sacred Sites
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Ancient Temples & Tombs
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        Explore the Valley of the Kings, where pharaohs like Tutankhamun were entombed with treasures for the afterlife. Marvel at the colossal temples of Abu Simbel, carved into mountainsides by Ramses II. Walk through the massive columns of Karnak Temple, once the largest religious complex in the ancient world.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Discover hieroglyphics telling stories of gods and pharaohs, and stand in the presence of monuments that have endured for thousands of years.
                                    </p>
                                </div>
                            </AnimatedSection>

                            <AnimatedImage delay={0.4}>
                                <div>
                                    <img
                                        src="https://images.unsplash.com/photo-1553913861-c0fddf2619ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Egyptian temples"
                                        className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </div>
                            </AnimatedImage>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Red Sea Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedImage delay={0.2}>
                                <div>
                                    <img
                                        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Red Sea diving"
                                        className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </div>
                            </AnimatedImage>

                            <AnimatedSection direction="left" delay={0.4}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Beach Paradise
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Red Sea Riviera
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        The Red Sea coast offers some of the world's best diving and snorkeling, with vibrant coral reefs and diverse marine life. Visit resort towns like Sharm El Sheikh and Hurghada for beach relaxation after exploring ancient sites. Crystal-clear waters reveal underwater worlds of colorful fish, rays, and even dolphins.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Try windsurfing, kitesurfing, or simply relax on pristine beaches with views of desert mountains meeting the sea.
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
                            backgroundImage: `url('https://images.unsplash.com/photo-1539768942893-daf53e448371?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                        }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
                    </div>

                    <div className="relative z-10 max-w-[1200px] mx-auto px-8 w-full">
                        <div className="max-w-[600px]">
                            <h2 className="text-[#FAF7F2] mb-5 text-4xl md:text-[52px] font-playfair font-normal leading-[1.2]">
                                GET QUOTATION
                            </h2>

                            <p className="text-[#EFE7DC] leading-[1.7] mb-10 text-lg md:text-[18px] font-inter">
                                Contact us to plan your incredible Egyptian adventure filled with ancient wonders, Nile cruises, and unforgettable experiences.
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
                        background: 'linear-gradient(135deg, #F5E8D5 0%, #E8D5C8 100%)'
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
                            Discover more incredible North African destinations. From Morocco's vibrant souks to Tunisia's ancient ruins, explore unforgettable cultural adventures.
                        </p>
                    </div>
                </section>
            </AnimatedSection>


            <ReviewsSection />
            <Footer />
        </div>
    );
}
