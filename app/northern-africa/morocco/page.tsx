'use client';

import React from 'react';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { AnimatedSection, AnimatedImage, StaggeredContent, StaggerItem } from '../../../components/animations';
import { ReviewsSection } from '../../../components/ReviewsSection';

export default function Morocco() {
    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <Header />

            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/50"></div>
                </div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-8 text-left">
                    <div className="max-w-[800px]">
                        <h1 className="text-[#FAF7F2] mb-6 text-5xl md:text-6xl lg:text-[72px] font-playfair font-normal leading-[1.1] tracking-[-0.02em]">
                            Magical Morocco
                        </h1>

                        <p className="text-[#EFE7DC] leading-relaxed text-lg md:text-2xl font-inter font-light">
                            Tour Duration: 7 Nights 8 Days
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
                                Morocco is a North African country bordering the Atlantic Ocean and Mediterranean Sea, distinguished by its Berber, Arabian and European cultural influences. Marrakesh's medina, a mazelike medieval quarter, offers entertainment and traditional souks selling ceramics, jewelry and metal lanterns. The capital Rabat's Kasbah of the Udayas is a 12th-century royal fort overlooking the water.
                            </p>

                            <p className="text-[#6B6B6B] leading-[1.8] mb-6 max-w-[900px] mx-auto text-base md:text-[18px] font-inter">
                                Experience the vibrant chaos of Jemaa el-Fnaa square in Marrakech, trek through the majestic Atlas Mountains, and spend a night under the stars in the Sahara Desert. Morocco offers a sensory feast of colors, scents, and sounds that will captivate your soul.
                            </p>

                            <p className="text-[#6B6B6B] leading-[1.8] mb-6 max-w-[900px] mx-auto text-base md:text-[18px] font-inter">
                                From the blue-painted streets of Chefchaouen to the ancient Roman ruins of Volubilis, from coastal Essaouira to imperial cities like Fez, Morocco presents an enchanting blend of old and new, tradition and modernity.
                            </p>

                            <p className="text-[#6B6B6B] leading-[1.8] max-w-[900px] mx-auto text-base md:text-[18px] font-inter">
                                Accommodation ranges from luxury riads in historic medinas to desert camps under starlit skies. You'll find boutique hotels in coastal towns, mountain lodges, and traditional guesthouses offering authentic Moroccan hospitality.
                            </p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Medinas & Souks Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedSection direction="left" delay={0.3}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Historic Quarters
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Medinas & Vibrant Souks
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        Lose yourself in the labyrinthine medinas of Marrakech and Fez, UNESCO World Heritage sites where time seems to stand still. Navigate narrow alleyways lined with colorful souks selling spices, carpets, leather goods, and traditional crafts. Watch artisans practice centuries-old techniques in small workshops.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Experience the magic of Jemaa el-Fnaa square as it transforms at sunset, with storytellers, musicians, and food stalls creating an unforgettable atmosphere.
                                    </p>
                                </div>
                            </AnimatedSection>

                            <AnimatedImage delay={0.2}>
                                <div>
                                    <img
                                        src="https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Moroccan medina"
                                        className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </div>
                            </AnimatedImage>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Sahara Desert Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedImage delay={0.2}>
                                <div>
                                    <img
                                        src="https://images.unsplash.com/photo-1566438480900-0609be27a4be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Sahara Desert"
                                        className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </div>
                            </AnimatedImage>

                            <AnimatedSection direction="right" delay={0.3}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Desert Adventure
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Sahara Desert Experience
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        Venture into the golden dunes of the Sahara Desert for an unforgettable experience. Ride camels across towering sand dunes at sunset, watch the sky transform into a canvas of colors, and spend the night in a traditional Berber camp under millions of stars. Wake up to spectacular sunrises over the desert landscape.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Experience traditional Berber hospitality with mint tea, authentic cuisine, and evening entertainment around the campfire.
                                    </p>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Atlas Mountains Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedSection direction="left" delay={0.3}>
                                <div className="order-last lg:order-first">
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Mountain Beauty
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Atlas Mountains & Berber Villages
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        Journey through the dramatic Atlas Mountains, where snow-capped peaks contrast with lush valleys and traditional Berber villages cling to mountainsides. Trek through scenic landscapes, visit local families in their homes, and experience authentic rural Moroccan life. The mountains offer breathtaking vistas and peaceful escapes.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Explore the fortified kasbahs along ancient caravan routes and discover hidden waterfalls in verdant gorges.
                                    </p>
                                </div>
                            </AnimatedSection>

                            <AnimatedImage delay={0.2}>
                                <div>
                                    <img
                                        src="https://images.unsplash.com/photo-1575016476277-c1e89916e5c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Atlas Mountains"
                                        className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </div>
                            </AnimatedImage>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Imperial Cities Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedImage delay={0.2}>
                                <div>
                                    <img
                                        src="https://images.unsplash.com/photo-1597212618440-806262de4f6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Moroccan architecture"
                                        className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </div>
                            </AnimatedImage>

                            <AnimatedSection direction="right" delay={0.3}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Royal Heritage
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Imperial Cities & Palaces
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        Explore Morocco's four imperial cities - Marrakech, Fez, Meknes, and Rabat. Marvel at ornate palaces, grand mosques, and historic madrasas adorned with intricate tilework and carved cedar. Visit the stunning Bahia Palace, the ancient University of Al Quaraouiyine, and the Hassan II Mosque with its towering minaret.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Discover the blue pearl of Chefchaouen, where entire streets are painted in shades of blue, creating a photographer's paradise.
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
                            backgroundImage: `url('https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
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
                                Contact us to plan your magical Moroccan adventure filled with vibrant souks, desert camps, and unforgettable experiences.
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
                            Discover more incredible North African destinations. From Egypt's ancient wonders to Tunisia's Mediterranean charm, explore unforgettable cultural journeys.
                        </p>
                    </div>
                </section>
            </AnimatedSection>

            <ReviewsSection />
            <Footer />
        </div>
    );
}
