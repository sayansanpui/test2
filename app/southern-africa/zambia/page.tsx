'use client';

import React from 'react';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { AnimatedSection, AnimatedImage, StaggeredContent, StaggerItem } from '../../../components/animations';
import { ReviewsSection } from '../../../components/ReviewsSection';

export default function Zambia() {
    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <Header />

            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1621414050345-53db43f7e7ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/50"></div>
                </div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-8 text-left">
                    <div className="max-w-[800px]">
                        <h1 className="text-[#FAF7F2] mb-6 text-4xl md:text-6xl lg:text-[72px] leading-tight" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400, letterSpacing: '-0.02em' }}>
                            Unforgettable Zambia
                        </h1>

                        <p className="text-[#EFE7DC] leading-relaxed text-lg md:text-2xl" style={{ fontFamily: 'var(--font-inter)', fontWeight: 300 }}>
                            Tour Duration: 7 Nights 8 Days
                        </p>
                    </div>
                </div>
            </section>

            {/* Tour Overview Section */}
            <AnimatedSection direction="bottom">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="text-center mb-12 md:mb-20">
                            <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-5xl" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                ZAMBIA WILDERNESS & VICTORIA FALLS SAFARI
                            </h2>

                            <p className="text-[#6F7F63] uppercase tracking-wider mb-8 text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                ITINERARY: 7 NIGHTS 8 DAYS
                            </p>

                            <p className="text-[#2B2B2B] leading-relaxed mb-8 text-lg md:text-xl" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                2 Nights Livingstone – 3 Nights South Luangwa – 2 Nights Lower Zambezi
                            </p>

                            <p className="text-[#6B6B6B] leading-relaxed max-w-[900px] mx-auto text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                Experience the raw beauty of Zambia, where thundering waterfalls meet pristine wilderness. Journey through legendary national parks, encounter remarkable wildlife, and discover why Zambia remains one of Africa's most authentic safari destinations.
                            </p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 1 Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div className="order-2 md:order-1">
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Day 1
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Arrival in Livingstone, Gateway to Victoria Falls
                                </h2 >

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Touch down at Harry Mwanga Nkumbula International Airport in Livingstone, where your Zambian adventure begins. Your guide will meet you for a scenic transfer to your luxury lodge overlooking the mighty Zambezi River.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    After settling into your accommodation, enjoy a leisurely afternoon at the lodge. As the sun begins to set, embark on a sunset cruise along the Zambezi, watching hippos surface and elephants come to drink as golden light bathes the river.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Overnight: Royal Livingstone Hotel ~ full board
                                </p>
                            </div>

                            <div className="order-1 md:order-2">
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Zambezi River sunset"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 2 Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-24 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div className="order-1 md:order-1">
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1589553416260-f586c8f1514f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Victoria Falls"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div className="order-2 md:order-2">
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Day 2
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Victoria Falls, The Smoke That Thunders
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Rise early for a guided tour of Victoria Falls, one of the Seven Natural Wonders of the World. Walk along viewing platforms as the Zambezi plunges 108 meters into the gorge below, creating clouds of mist that rise hundreds of feet into the air.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Experience the falls from multiple viewpoints, each offering a different perspective of this natural wonder. For the adventurous, optional activities include white-water rafting on the Zambezi, bungee jumping from the Victoria Falls Bridge, or a helicopter flight over the falls.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    In the afternoon, visit a local village to learn about Zambian culture and traditions, or explore the vibrant crafts market in Livingstone town.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Overnight: Royal Livingstone Hotel ~ full board
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 3 Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div className="order-2 md:order-1">
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Day 3
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Journey to South Luangwa National Park
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    After breakfast, transfer to the airport for your flight to South Luangwa National Park, one of Africa's greatest wildlife sanctuaries. Known as the birthplace of the walking safari, South Luangwa offers some of the continent's finest game viewing.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Arrive at your bush camp in time for lunch, then embark on your first game drive as the heat of the day begins to cool. Watch for leopards in the trees, elephants at the riverbanks, and vast herds of buffalo grazing in the floodplains.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Overnight: Mfuwe Lodge ~ full board including activities
                                </p>
                            </div>

                            <div className="order-1 md:order-2">
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1535338623859-40e1b1616989?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="South Luangwa landscape"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 4 Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-24 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div className="order-1 md:order-1">
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1564760055775-d63b17a55c44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Leopard in tree"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div className="order-2 md:order-2">
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Day 4
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Walking Safari & Evening Game Drive
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Begin your day with a walking safari, the perfect way to experience the African bush on foot. Led by expert guides and armed scouts, track animals through the wilderness while learning about the smaller details of the ecosystem – from insects and birds to medicinal plants and animal tracks.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Return to camp for a leisurely lunch and afternoon siesta. As temperatures cool, head out for an evening game drive. South Luangwa is renowned for leopard sightings, and the park's high density of these elusive cats makes this an unforgettable experience. Watch as the bush comes alive at dusk, with predators beginning their nightly hunt.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Overnight: Mfuwe Lodge ~ full board including activities
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 5 Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div className="order-2 md:order-1">
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Day 5
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Full Day South Luangwa Safari Experience
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Dedicate this day to exploring the diverse habitats of South Luangwa. Start with an early morning game drive when animals are most active, seeking out lions, wild dogs, and the park's impressive concentration of thornicroft giraffes found nowhere else on earth.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Spend time at one of the hippo pools, watching these massive creatures interact, while crocodiles bask on the banks. The birdlife is exceptional, with over 400 species recorded in the park, including the vibrant carmine bee-eaters that nest in the riverbanks.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Conclude your day with a night drive, searching for nocturnal species like genets, civets, porcupines, and perhaps the rarely seen aardvark.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Overnight: Mfuwe Lodge ~ full board including activities
                                </p>
                            </div>

                            <div className="order-1 md:order-2">
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1551316679-9c6ae9dec224?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Giraffe in South Luangwa"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 6 Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-24 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div className="order-1 md:order-1">
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1516426122078-c23e76319801?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Lower Zambezi River"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div className="order-2 md:order-2">
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Day 6
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Transfer to Lower Zambezi National Park
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    After breakfast, fly to Lower Zambezi National Park, a pristine wilderness area where the Zambezi River forms a natural boundary with Zimbabwe. The park's floodplains and channels create ideal conditions for water-based safaris and exceptional game viewing.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Arrive at your riverside camp and settle in before your afternoon activity. Choose between a canoe safari on the Zambezi, silently paddling past elephants and buffalo, or a traditional game drive along the riverbanks where wildlife congregates to drink.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Overnight: Sausage Tree Camp ~ full board including activities
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 7 Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div className="order-2 md:order-1">
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Day 7
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Zambezi River Adventures & Tiger Fishing
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Wake to the sounds of the river and embark on a sunrise canoe safari, gliding through channels where hippos wallow and fish eagles cry overhead. The Lower Zambezi offers unique opportunities to view wildlife from the water, bringing you to eye level with elephants crossing the river and crocodiles sunning on sandbanks.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    For fishing enthusiasts, try your hand at catching the legendary tiger fish, known for their fighting spirit and razor-sharp teeth. The Zambezi is one of Africa's premier fishing destinations.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    End your day with a final game drive through the park, savoring the last moments of your Zambian wilderness adventure as the sun sets over the Zambezi escarpment.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Overnight: Sausage Tree Camp ~ full board including activities
                                </p>
                            </div>

                            <div className="order-1 md:order-2">
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1549366021-9f761d450615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Elephant crossing Zambezi"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 8 Section */}
            <AnimatedSection direction="bottom">
                <section className="py-16 md:py-24 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="text-center">
                            <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                Day 8
                            </p>

                            <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                Departure from Zambia
                            </h2>

                            <p className="text-[#2B2B2B] leading-relaxed max-w-[700px] mx-auto text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                Enjoy a final morning in the bush before transferring to Lusaka for your onward journey, carrying memories of Zambia's pristine wilderness and remarkable wildlife encounters.
                            </p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Wildlife Highlights Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div className="order-1 md:order-1">
                                <AnimatedImage delay={0.2}>
                                    <img
                                        src="https://images.unsplash.com/photo-1535083783855-76ae62b2914e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="African wildlife"
                                        className="w-full h-[300px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div className="order-2 md:order-2">
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Wildlife Encounters
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Zambia's Legendary Wildlife
                                </h2 >

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Zambia offers some of Africa's most authentic and uncrowded safari experiences. With fewer tourists than East Africa, you'll enjoy intimate wildlife encounters in pristine wilderness areas.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    South Luangwa is famous for its leopard population, often considered the best place in Africa to see these magnificent cats. The park also supports large populations of elephants, lions, wild dogs, and over 60 mammal species.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Lower Zambezi's riverine ecosystem attracts buffalo herds thousands strong, alongside pods of hippos and enormous Nile crocodiles. The combination of water and land-based safaris offers unparalleled variety.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Call to Action Section */}
            <AnimatedSection direction="bottom">
                <section className="relative min-h-[500px] md:h-[600px] w-full flex items-center justify-center py-16 md:py-0">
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
                            <h2 className="text-[#FAF7F2] mb-5 text-4xl md:text-[52px] leading-tight" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                Ready to Explore Zambia?
                            </h2>

                            <p className="text-[#EFE7DC] leading-relaxed mb-10 text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.7' }}>
                                Contact us to plan your unforgettable journey through Zambia's wilderness, from Victoria Falls to the untamed beauty of South Luangwa and Lower Zambezi.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="px-8 py-4 bg-[#6F7F63] text-[#FAF7F2] hover:bg-[#5f6e55] transition-all rounded-sm shadow-lg hover:shadow-xl cursor-pointer text-center" style={{ fontSize: '16px', fontFamily: 'var(--font-inter)', fontWeight: 500 }}>
                                    Get Quotation
                                </button>

                                <button className="px-8 py-4 border-2 border-[#FAF7F2] text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#2B2B2B] transition-all rounded-sm cursor-pointer text-center" style={{ fontSize: '16px', fontFamily: 'var(--font-inter)', fontWeight: 500 }}>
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
                        <div className="text-center mb-12 md:mb-16">
                            <h2 className="text-[#2B2B2B] mb-4 text-3xl md:text-[48px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                Traveler Experiences
                            </h2>
                        </div>

                        <div className="max-w-[800px] mx-auto">
                            <blockquote className="text-center">
                                <p className="text-[#2B2B2B] leading-relaxed mb-6 text-lg md:text-xl" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400, fontStyle: 'italic', lineHeight: '1.7' }}>
                                    "Zambia exceeded every expectation. From walking with elephants in South Luangwa to canoeing alongside hippos in the Lower Zambezi, this was the authentic African safari we'd been dreaming of. The guides were exceptional, and the lack of crowds made it feel like we had the wilderness to ourselves."
                                </p>

                                <footer className="text-[#6B6B6B]" style={{ fontSize: '15px', fontFamily: 'var(--font-inter)' }}>
                                    — Wildlife Enthusiast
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
                        <p className="text-[#6F7F63] uppercase tracking-wider mb-5 text-xs md:text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                            Explore More
                        </p>

                        <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[52px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                            You May Also Like
                        </h2>

                        <p className="text-[#6B6B6B] leading-relaxed max-w-[650px] mx-auto text-base md:text-lg" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                            Discover more incredible safari destinations across Southern Africa. From Zimbabwe's Hwange National Park to Botswana's Okavango Delta, explore unforgettable wilderness adventures.
                        </p>
                    </div>
                </section>
            </AnimatedSection>

            <ReviewsSection />

            <Footer />
        </div>
    );
}
