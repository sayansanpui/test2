'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { AnimatedSection, AnimatedImage, StaggeredContent, StaggerItem } from '../../../components/animations';
import { ReviewsSection } from '../../../components/ReviewsSection';

export default function Seychelles() {
    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <Header />

            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1668800477238-0c701ec52be9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/50"></div>
                </div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-8 text-left">
                    <div className="max-w-[800px]">
                        <h1 className="text-[#FAF7F2] mb-6 text-5xl md:text-6xl lg:text-[72px] font-playfair font-normal leading-[1.1] tracking-[-0.02em]">
                            Incredible Seychelles
                        </h1>

                        <p className="text-[#EFE7DC] leading-relaxed text-lg md:text-2xl font-inter font-light">
                            Tour Duration: 6 Nights 7 Days
                        </p>
                    </div>
                </div>
            </section>

            {/* Tour Overview Section */}
            <AnimatedSection direction="bottom">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <StaggeredContent className="text-center mb-12 md:mb-20">
                            <StaggerItem>
                                <p className="text-[#2B2B2B] leading-[1.8] mb-6 max-w-[900px] mx-auto text-base md:text-[18px] font-inter">
                                    Seychelles is an archipelago of 115 islands in the Indian Ocean, off East Africa. It's known for its beaches, coral reefs, nature reserves, and rare wildlife such as giant Aldabra tortoises. The islands offer pristine white-sand beaches, crystal-clear turquoise waters, and lush tropical forests that create a true paradise on earth.
                                </p>
                            </StaggerItem>

                            <StaggerItem>
                                <p className="text-[#6B6B6B] leading-[1.8] mb-6 max-w-[900px] mx-auto text-base md:text-[18px] font-inter">
                                    From the UNESCO World Heritage Site of Vallée de Mai on Praslin to the iconic granite boulders of La Digue's beaches, Seychelles offers unique natural wonders. The islands are perfect for snorkeling, diving, island hopping, and simply relaxing in one of the world's most beautiful settings.
                                </p>
                            </StaggerItem>

                            <StaggerItem>
                                <p className="text-[#6B6B6B] leading-[1.8] mb-6 max-w-[900px] mx-auto text-base md:text-[18px] font-inter">
                                    Seychelles is also a haven for food lovers, offering fresh seafood, Creole cuisine with rich flavors, and tropical fruits. From beachside grills serving the catch of the day to fine dining experiences with ocean views, the islands provide culinary delights at every turn.
                                </p>
                            </StaggerItem>

                            <StaggerItem>
                                <p className="text-[#6B6B6B] leading-[1.8] max-w-[900px] mx-auto text-base md:text-[18px] font-inter">
                                    Accommodation ranges from luxury resorts on private beaches to charming guesthouses, with options across all three main islands - Mahé, Praslin, and La Digue. You'll also find intimate boutique hotels and eco-lodges nestled in tropical gardens.
                                </p>
                            </StaggerItem>
                        </StaggeredContent>
                    </div>
                </section>
            </AnimatedSection>

            {/* Beach Paradise Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedSection direction="left" delay={0.2}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Beach Paradise
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        World's Most Beautiful Beaches
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        Seychelles is home to some of the world's most stunning beaches, from the iconic Anse Source d'Argent with its dramatic granite boulders to the pristine sands of Anse Lazio. Each beach offers a unique paradise experience with powdery white sand and crystal-clear turquoise waters.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Relax under swaying palm trees, explore hidden coves, or simply soak in the tropical sun on beaches that have remained virtually untouched for centuries.
                                    </p>
                                </div>
                            </AnimatedSection>

                            <AnimatedImage delay={0.3}>
                                <img
                                    src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                    alt="Seychelles beaches"
                                    className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                />
                            </AnimatedImage>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Island Hopping Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedImage delay={0.2}>
                                <img
                                    src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                    alt="Island hopping in Seychelles"
                                    className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                />
                            </AnimatedImage>

                            <AnimatedSection direction="right" delay={0.3}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Island Adventures
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Island Hopping Experience
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        Experience the magic of hopping between Mahé, Praslin, and La Digue. Each island offers its own unique charm - from the bustling capital Victoria on Mahé to the laid-back bicycle culture of La Digue. Explore hidden beaches, pristine nature reserves, and authentic Creole villages.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Travel by traditional ferries or private boat charters, discovering secluded coves and snorkeling spots accessible only by sea.
                                    </p>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* UNESCO Heritage Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedSection direction="left" delay={0.2}>
                                <div className="order-last lg:order-first">
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Natural Wonders
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Vallée de Mai Nature Reserve
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        Visit the UNESCO World Heritage Vallée de Mai on Praslin Island, home to the legendary Coco de Mer palm. This prehistoric forest is one of only two places in the world where the iconic palm grows naturally, alongside rare Black Parrots and other endemic species.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Walk through this enchanted forest and experience nature as it existed thousands of years ago, surrounded by towering palms and exotic wildlife.
                                    </p>
                                </div>
                            </AnimatedSection>

                            <AnimatedImage delay={0.3}>
                                <img
                                    src="https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                    alt="Vallée de Mai"
                                    className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                />
                            </AnimatedImage>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Marine Activities Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedImage delay={0.2}>
                                <img
                                    src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                    alt="Snorkeling in Seychelles"
                                    className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                />
                            </AnimatedImage>

                            <AnimatedSection direction="right" delay={0.3}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Marine Paradise
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Underwater Adventures
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        Seychelles' crystal-clear waters offer world-class snorkeling and diving opportunities. Explore vibrant coral reefs teeming with tropical fish, sea turtles, and rays. The protected marine parks ensure pristine underwater ecosystems perfect for both beginners and experienced divers.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Try kayaking through mangrove forests, take a glass-bottom boat tour, or embark on a sunset cruise to spot dolphins in their natural habitat.
                                    </p>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Culinary Experience Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedSection direction="left" delay={0.2}>
                                <div className="order-last lg:order-first">
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Culinary Delights
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Creole Cuisine & Fresh Seafood
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        Seychelles offers a unique culinary fusion of African, French, Chinese, and Indian influences. Enjoy fresh grilled fish on the beach, traditional Creole curries, and tropical fruits straight from local markets. Each island has its own signature dishes and local specialties.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Don't miss the local takeaways serving octopus curry, fish vindaye, and refreshing coconut water from roadside vendors.
                                    </p>
                                </div>
                            </AnimatedSection>

                            <AnimatedImage delay={0.3}>
                                <img
                                    src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                    alt="Seychelles cuisine"
                                    className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                />
                            </AnimatedImage>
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
                            backgroundImage: `url('https://images.unsplash.com/photo-1506544671-9bbd08dafa4c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`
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
                                Contact us to plan your incredible Seychelles escape filled with pristine beaches, island adventures, and unforgettable experiences.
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
                            Discover more incredible island destinations. From Mauritius's diverse landscapes to Madagascar's unique biodiversity, explore unforgettable tropical adventures.
                        </p>
                    </div>
                </section>
            </AnimatedSection>

            <ReviewsSection />
            <Footer />
        </div >
    );
}
