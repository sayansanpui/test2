'use client';

import React from 'react';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { AnimatedSection, AnimatedImage, StaggeredContent, StaggerItem } from '../../../components/animations';
import { ReviewsSection } from '../../../components/ReviewsSection';

export default function Tanzania() {
    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <Header />

            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1547970810-dc1eac37d174?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                    }}
                >
                    <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-black/50"></div>
                </div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-8 text-left">
                    <div className="max-w-[800px]">
                        <h1 className="text-[#FAF7F2] mb-6 text-5xl md:text-6xl lg:text-[72px] font-playfair font-normal leading-[1.1] tracking-[-0.02em]">
                            Tanzanian Safari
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
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <div>
                                <img
                                    src="https://images.unsplash.com/photo-1523805009345-7448845a9e53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                    alt="Tanzania safari wildlife"
                                    className="w-full h-[350px] md:h-[600px] object-cover rounded-sm shadow-2xl"
                                />
                            </div>

                            <div>
                                <h2 className="text-[#2B2B2B] mb-8 text-3xl md:text-[48px] font-playfair font-normal">
                                    Tanzania & Kenya – An Unforgettable Magic - 10 NIGHTS 11 DAYS
                                </h2>

                                <div className="mb-8">
                                    <h3 className="text-[#2B2B2B] mb-6 text-2xl md:text-[28px] font-playfair font-normal">
                                        Itinerary Flow:
                                    </h3>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[18px] font-inter">
                                        1 Night Arusha – 1 Night Karatu via Tarangire NP - 1 Night Ngorongoro - 2 Nights Serengeti NP – 2 Nights Masai Mara – 2 Nights Elementaita (Naivasha & Nakuru) – 1 Night Nairobi.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day-wise Itinerary Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <h2 className="text-[#2B2B2B] mb-12 text-center text-3xl md:text-[48px] font-playfair font-normal">
                            Complete Itinerary
                        </h2>

                        <div className="max-w-[900px] mx-auto space-y-10">
                            {/* Day 1 */}
                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-normal">
                                    DAY 1 : KILIMANJARO AIRPORT TO ARUSHA
                                </h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                    Arrive irport (NBO) by flight from India. Upon arrival at airport our representative & guide will meet you in Arrival area immediately and welcome you to the gracious and beautifully country. Drive to Arusha crossing the Namanga border after the international flight your travel effort will be well rewarded by this cozy retreat of good hotel and nice food. Overnight at Arusha. (D)
                                </p>
                            </div>

                            {/* Day 2 */}
                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-normal">
                                    DAY 2 : ARUSHA TO TARANGIRE NATIONAL PARK
                                </h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                    After breakfast Pick up from Arusha hotel at 8.00m then take 3 hours driver to Tarangire national park and you will have full day game drive inside this park Location of Tarangire national park is 115 km from Arusha and cover area square of 2800 km. Wild animals drink water from Tarangire river where the name Tarangire came from. The park has major attractions which is a large number of elephants, climbing trees pythons and baobab trees. Also you will be able to see lions, leopards and other animals. Overnight at Karatu (B,PL,D)
                                </p>
                            </div>

                            {/* Day 3 */}
                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-normal">
                                    DAY 3 : KARATU TO NGORONGORO
                                </h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                    After breakfast drive to the famous Ngorongoro crater. Ngorongoro is very quite unique as its physical protection from man natural beauty ranks it among the most pristine wilderness on the earth. It has been also declared the world heritage and is the largest intact crater in the world. Depart for a tour of the crater floor, which is home to numerous plains game and the big five. Spend the day within the crater and have lunch at one of the famous picnic spots in the park. In the evening return to lodge. Overnight at Ngorongoro. (B,PL,D)
                                </p>
                            </div>

                            {/* Day 4 */}
                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-normal">
                                    DAY 4 : NGORONGORO TO SERENGETI
                                </h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                    After full breakfast, pack your luggage in the safari jeep & start en-route game drive to Serengeti with lunch inside the jeep. Evening game drive. Dinner & overnight at Serengeti. (B,PL,D)
                                </p>
                            </div>

                            {/* Day 5 */}
                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-normal">
                                    DAY 5 : SERENGETI CENTRAL FULL DAY GAME DRIVE
                                </h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                    Sunrise game drive. Full day exploring Serengeti plains. Dinner & overnight at Serengeti. (B,PL,D)
                                </p>
                            </div>

                            {/* Day 6 */}
                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-normal">
                                    DAY 6 : SERENGETI TO MASAIMARA
                                </h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                    Depart to Masai Mara via Isibania Border. Immigration formalities. Afternoon game drive. Dinner & overnight at Masaimara. (B,PL,D)
                                </p>
                            </div>

                            {/* Day 7 */}
                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-normal">
                                    DAY 7 : MASAIMARA NATIONAL PARK
                                </h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                    Full day game drives. Optional activities available.
                                </p>
                            </div>

                            {/* Day 8 */}
                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-normal">
                                    DAY 8 : MASAIMARA TO LAKE ELEMENTAITA
                                </h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                    Morning game drive. Visit Masai Village (Optional). Overnight at Elementaita. Meals-B/L/D*
                                </p>
                            </div>

                            {/* Day 9 */}
                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-normal">
                                    DAY 9 : NAKURU
                                </h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                    Morning game drive at Lake Nakuru NP. Overnight at Elementaita. Meals-B/L/D*
                                </p>
                            </div>

                            {/* Day 10 */}
                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-normal">
                                    DAY 10 : NAIVASHA TO NAIROBI
                                </h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                    Boat ride at Lake Naivasha. Overnight at Nairobi.
                                </p>
                            </div>

                            {/* Day 11 */}
                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-normal">
                                    DAY 11 : DEPARTURE
                                </h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                    After breakfast drop at airport for onward flight.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Highlights with Image Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedImage delay={0.2}>
                                <img
                                    src="https://images.unsplash.com/photo-1516426122078-c23e76319801?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                    alt="Tanzania safari landscape"
                                    className="w-full h-[350px] md:h-[600px] object-cover rounded-sm shadow-2xl"
                                />
                            </AnimatedImage>

                            <AnimatedSection direction="left" delay={0.3}>
                                <div>
                                    <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                                        Cross-Border Adventure
                                    </p>

                                    <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px] font-playfair font-normal">
                                        Tanzania & Kenya Combined
                                    </h2>

                                    <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                                        Experience the best of both countries in one unforgettable journey. From Tanzania's Serengeti to Kenya's Masai Mara, witness the great migration across borders.
                                    </p>

                                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        This comprehensive safari takes you through world-renowned national parks, offering unparalleled wildlife encounters and breathtaking landscapes.
                                    </p>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Inclusions & Exclusions Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
                            {/* Inclusions */}
                            <div>
                                <h2 className="text-[#2B2B2B] mb-8 text-2xl md:text-[36px] font-playfair font-normal">
                                    Inclusions
                                </h2>

                                <div className="space-y-4">
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        10 Nights Accommodation & Meals
                                    </p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Park Fees & Activities
                                    </p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Transportation
                                    </p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Visa Insurance & Trip Crew
                                    </p>
                                </div>
                            </div>

                            {/* Exclusions */}
                            <div>
                                <h2 className="text-[#2B2B2B] mb-8 text-2xl md:text-[36px] font-playfair font-normal">
                                    Exclusions
                                </h2>

                                <div className="space-y-4">
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        International & Domestic Airfare
                                    </p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Visa, Insurance, Vaccines
                                    </p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Personal expenses
                                    </p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        GST & TCS
                                    </p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Optional activities
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Payment & Cancellation Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
                            {/* Payment Terms */}
                            <div>
                                <h2 className="text-[#2B2B2B] mb-8 text-2xl md:text-[36px] font-playfair font-normal">
                                    Payment Terms
                                </h2>

                                <div className="space-y-4">
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        50% advance on booking
                                    </p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Full payment before 30 days
                                    </p>
                                </div>
                            </div>

                            {/* Cancellation Policies */}
                            <div>
                                <h2 className="text-[#2B2B2B] mb-8 text-2xl md:text-[36px] font-playfair font-normal">
                                    Cancellation Policies
                                </h2>

                                <div className="space-y-4">
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        After confirmation – 35%
                                    </p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        60 days prior – 50%
                                    </p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                                        Within 45 days – 100%
                                    </p>
                                </div>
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
                            backgroundImage: `url('https://images.unsplash.com/photo-1516426122078-c23e76319801?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                        }}
                    >
                        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-transparent"></div>
                    </div>

                    <div className="relative z-10 max-w-[1200px] mx-auto px-8 w-full">
                        <div className="max-w-[600px]">
                            <h2 className="text-[#FAF7F2] mb-5 text-3xl sm:text-4xl md:text-[52px] font-playfair font-normal leading-[1.2]">
                                Ready for an Unforgettable Adventure?
                            </h2>

                            <p className="text-[#EFE7DC] leading-[1.7] mb-10 text-base sm:text-lg md:text-[18px] font-inter">
                                Contact us for a detailed quotation and start planning your Tanzania & Kenya safari experience.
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

            <ReviewsSection />
            <Footer />
        </div>
    );
}
