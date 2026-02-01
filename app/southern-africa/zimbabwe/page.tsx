'use client';

import React from 'react';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { AnimatedSection, AnimatedImage, StaggeredContent, StaggerItem } from '../../../components/animations';
import { ReviewsSection } from '../../../components/ReviewsSection';

export default function Zimbabwe() {
    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <Header />

            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1523805009345-7448845a9e53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                    }}
                >
                    <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-black/50"></div>
                </div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-8 text-left">
                    <div className="max-w-[800px]">
                        <h1 className="text-[#FAF7F2] mb-6 text-4xl md:text-[72px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400, lineHeight: '1.1', letterSpacing: '-0.02em' }}>
                            Explore Zimbabwe
                        </h1>

                        <p className="text-[#EFE7DC] leading-relaxed text-lg md:text-[24px]" style={{ fontFamily: 'var(--font-inter)', fontWeight: 300 }}>
                            Tour Duration: 8 Nights 9 Days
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
                                ZIMBABWE WILDLIFE & WONDERS SAFARI
                            </h2>

                            <p className="text-[#6F7F63] uppercase tracking-wider mb-8 text-xs md:text-[14px]" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                ITINERARY: 8 NIGHTS 9 DAYS
                            </p>

                            <p className="text-[#2B2B2B] leading-relaxed mb-8 text-lg md:text-[20px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                3 Nights Victoria Falls – 3 Nights Hwange National Park – 2 Nights Matobo Hills
                            </p>

                            <p className="text-[#6B6B6B] leading-relaxed max-w-[900px] mx-auto text-base md:text-[18px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                Discover Zimbabwe's extraordinary wildlife heritage and natural wonders. From the thundering Victoria Falls to the vast elephant herds of Hwange, ancient rock art of Matobo Hills, and the mighty Zambezi River, experience the heart of Southern Africa's wilderness.
                            </p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 1 Section */}
            <AnimatedSection direction="left">
                <section className="py-12 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Day 1
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Arrival at Victoria Falls
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Touch down at Victoria Falls International Airport, where your Zimbabwean adventure begins. Your guide will welcome you and transfer you to your luxury hotel overlooking the spray of the magnificent Victoria Falls.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    After settling in and enjoying lunch at the hotel, spend the afternoon at leisure. Take a stroll through the Victoria Falls town, browse local crafts at the vibrant markets, or simply relax by the pool listening to the distant roar of the falls.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    As evening approaches, embark on a sunset cruise along the Upper Zambezi River. Drift past islands where elephants wade, watch hippos surface, and observe crocodiles basking on the banks as the African sun paints the sky in brilliant hues.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Overnight: Victoria Falls Hotel ~ full board
                                </p>
                            </div>

                            <div>
                                <AnimatedImage>
                                    <img
                                        src="https://images.unsplash.com/photo-1621414050345-53db43f7e7ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Victoria Falls Zimbabwe"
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
                <section className="py-12 md:py-24 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div>
                                <AnimatedImage>
                                    <img
                                        src="https://images.unsplash.com/photo-1589553416260-f586c8f1514f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Victoria Falls rainforest"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Day 2
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Victoria Falls Guided Tour & Rainforest Walk
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Begin your morning with a guided tour of Victoria Falls, locally known as Mosi-oa-Tunya, "The Smoke That Thunders." Walk along the rainforest trails that hug the gorge edge, where the spray creates a perpetual mist and rainbows arch across the chasm.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Your expert guide will lead you to the best viewpoints, from Devil's Cataract to Rainbow Falls, explaining the geological history and cultural significance of this UNESCO World Heritage Site. At the height of the flood season, the spray can rise over 400 meters into the air.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    The afternoon offers optional adrenaline activities: bungee jumping from the Victoria Falls Bridge, white-water rafting through the Batoka Gorge, or a helicopter flight over the falls for a bird's-eye perspective of this natural wonder. Alternatively, enjoy a more relaxed afternoon with high tea at the historic Victoria Falls Hotel.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Overnight: Victoria Falls Hotel ~ full board
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 3 Section */}
            <AnimatedSection direction="left">
                <section className="py-12 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Day 3
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Zambezi National Park Game Drive & Cultural Experience
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Start your day with an early morning game drive in Zambezi National Park, located just upstream from Victoria Falls. The park's riverine environment supports healthy populations of elephants, buffalo, sable antelope, and lions, with excellent opportunities for wildlife photography.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Return to your hotel for brunch and a brief rest. In the afternoon, visit a local village to experience Zimbabwean culture firsthand. Meet community members, learn about traditional customs, watch local craftsmen at work, and gain insight into daily life in rural Zimbabwe.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    End your day with a memorable bush dinner under the African stars, accompanied by traditional music and dance performances.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Overnight: Victoria Falls Hotel ~ full board
                                </p>
                            </div>

                            <div>
                                <AnimatedImage>
                                    <img
                                        src="https://images.unsplash.com/photo-1516426122078-c23e76319801?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Zambezi National Park"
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
                <section className="py-12 md:py-24 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div>
                                <AnimatedImage>
                                    <img
                                        src="https://images.unsplash.com/photo-1549366021-9f761d450615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="African elephant herd"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Day 4
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Transfer to Hwange National Park
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    After breakfast, depart Victoria Falls for Hwange National Park, Zimbabwe's largest and most famous wildlife reserve. The scenic drive takes you through diverse landscapes, from mopane woodland to vast grassland plains.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Hwange is renowned for its elephant population – over 40,000 elephants roam this vast wilderness, making it one of the largest elephant concentrations in the world. Arrive at your safari lodge in time for lunch and settle into your comfortable accommodation.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    As the afternoon heat begins to subside, head out on your first game drive through Hwange. Watch as massive elephant herds gather at waterholes, while giraffes browse on acacia trees and lions rest in the shade, preparing for their evening hunt.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Overnight: Elephant's Eye Lodge ~ full board including activities
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 5 Section */}
            <AnimatedSection direction="left">
                <section className="py-12 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Day 5
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Full Day Hwange Safari Experience
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Wake before dawn for an early morning game drive when predators are most active and the bush comes alive. Track lion prides returning from their night's hunt, spot leopards in the golden morning light, and observe the incredible diversity of antelope species that call Hwange home.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Return to the lodge for breakfast and a mid-day rest. During the heat of the afternoon, wildlife congregates around waterholes, offering excellent viewing from the lodge's elevated hide. Watch the complex social dynamics of elephant families, buffalo herds, and visiting predators.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Your afternoon game drive ventures deeper into the park, exploring different habitats and searching for rarer species like wild dogs, cheetahs, and sable antelope. End the day with sundowners in the bush, toasting to spectacular African sunsets.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Overnight: Elephant's Eye Lodge ~ full board including activities
                                </p>
                            </div>

                            <div>
                                <AnimatedImage>
                                    <img
                                        src="https://images.unsplash.com/photo-1564760055775-d63b17a55c44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Lion in Hwange"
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
                <section className="py-12 md:py-24 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div>
                                <AnimatedImage>
                                    <img
                                        src="https://images.unsplash.com/photo-1551316679-9c6ae9dec224?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Giraffe in Hwange"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Day 6
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Walking Safari & Wildlife Tracking
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Experience Hwange on foot with a guided walking safari. Accompanied by professional guides and armed scouts, explore the bush at ground level, learning to read animal tracks, identify bird calls, and understand the intricate relationships within the ecosystem.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Walking safaris offer a completely different perspective – the smell of the earth, the sound of every bird, and the thrill of encountering wildlife on foot. Your guides will share their deep knowledge of animal behavior, medicinal plants, and survival skills.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    After lunch and rest, enjoy a final afternoon game drive, making the most of your time in this magnificent wilderness. As night falls, embark on a night drive to spot nocturnal species including hyenas, honey badgers, genets, and if fortunate, leopards on the hunt.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Overnight: Elephant's Eye Lodge ~ full board including activities
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 7 Section */}
            <AnimatedSection direction="left">
                <section className="py-12 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Day 7
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Journey to Matobo Hills National Park
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    After breakfast, depart Hwange for Matobo Hills National Park, a landscape of ancient granite formations and spiritual significance. The scenic drive takes you through rural Zimbabwe, passing traditional villages and agricultural lands.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Arrive at your lodge nestled among the dramatic kopjes (granite outcrops) and balancing rocks that define this mystical landscape. Matobo Hills is a UNESCO World Heritage Site, protecting not only wildlife but also some of the world's finest collections of rock art, created by San people over thousands of years.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    In the afternoon, visit the grave of Cecil Rhodes at World's View, offering panoramic vistas across the Matobo Hills. Then embark on a game drive to track the park's famous white and black rhinoceros populations – Matobo has become a sanctuary for these endangered species.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Overnight: Big Cave Camp ~ full board including activities
                                </p>
                            </div>

                            <div>
                                <AnimatedImage>
                                    <img
                                        src="https://images.unsplash.com/photo-1535338623859-40e1b1616989?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Matobo Hills rock formations"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 8 Section */}
            <AnimatedSection direction="right">
                <section className="py-12 md:py-24 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div>
                                <AnimatedImage>
                                    <img
                                        src="https://images.unsplash.com/photo-1535083783855-76ae62b2914e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Rhino tracking"
                                        className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Day 8
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Rhino Tracking & Ancient Rock Art
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Begin your day with an exhilarating rhino tracking experience on foot. Following armed rangers through the rocky terrain, track both white and black rhinos to observe these magnificent creatures in their natural habitat. This intimate encounter supports crucial conservation efforts protecting Zimbabwe's rhino populations.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    After returning to camp for lunch, visit some of Matobo's remarkable rock art sites. View ancient San paintings depicting hunting scenes, spiritual ceremonies, and wildlife, created thousands of years ago and remarkably well preserved in the granite shelters.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Conclude your day with a sunset drive through the hills, watching the granite formations glow golden in the fading light while black eagles soar overhead. The park is also home to leopards, though these elusive cats are rarely seen.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Overnight: Big Cave Camp ~ full board including activities
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day 9 Section */}
            <AnimatedSection direction="left">
                <section className="py-12 md:py-24 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="text-center">
                            <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                Day 9
                            </p>

                            <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[42px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                Departure from Zimbabwe
                            </h2>

                            <p className="text-[#2B2B2B] leading-relaxed max-w-[700px] mx-auto text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                After a leisurely breakfast, transfer to Bulawayo for your onward flight, or continue to Victoria Falls for international connections. Depart with unforgettable memories of Zimbabwe's wildlife, landscapes, and ancient heritage.
                            </p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Wildlife Highlights Section */}
            <AnimatedSection direction="bottom">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                            <div>
                                <AnimatedImage>
                                    <img
                                        src="https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                        alt="Elephant family"
                                        className="w-full h-[300px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                                    />
                                </AnimatedImage>
                            </div>

                            <div>
                                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                                    Wildlife & Conservation
                                </p>

                                <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[48px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                    Zimbabwe's Conservation Success
                                </h2>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    Zimbabwe has emerged as one of Africa's conservation success stories. Hwange National Park protects one of the world's largest elephant populations, while Matobo Hills has become a critical sanctuary for both black and white rhinoceros.
                                </p>

                                <p className="text-[#2B2B2B] leading-relaxed mb-5 text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    The country's commitment to wildlife protection has created safe havens where endangered species thrive. From the Big Five to rare antelope species and over 650 bird species, Zimbabwe offers extraordinary biodiversity.
                                </p>

                                <p className="text-[#6B6B6B] leading-relaxed text-base md:text-[17px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                                    By visiting Zimbabwe's national parks, you directly support conservation efforts and local communities, ensuring these wilderness areas remain protected for future generations.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Call to Action Section */}
            <AnimatedSection direction="bottom">
                <section className="relative h-[600px] w-full flex items-center justify-center">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: `url('https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                        }}
                    >
                        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-transparent"></div>
                    </div>

                    <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-8 w-full">
                        <div className="max-w-[600px]">
                            <h2 className="text-[#FAF7F2] mb-5 text-4xl md:text-[52px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400, lineHeight: '1.2' }}>
                                Ready to Discover Zimbabwe?
                            </h2>

                            <p className="text-[#EFE7DC] leading-relaxed mb-10 text-base md:text-[18px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.7' }}>
                                Contact us to plan your extraordinary journey through Zimbabwe's natural wonders, from Victoria Falls to the wildlife-rich plains of Hwange and the ancient landscapes of Matobo Hills.
                            </p>

                            <div className="flex flex-col md:flex-row gap-4">
                                <button className="px-8 py-4 bg-[#6F7F63] text-[#FAF7F2] hover:bg-[#5f6e55] transition-all rounded-sm shadow-lg hover:shadow-xl cursor-pointer text-base" style={{ fontFamily: 'var(--font-inter)', fontWeight: 500 }}>
                                    Get Quotation
                                </button>

                                <button className="px-8 py-4 border-2 border-[#FAF7F2] text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#2B2B2B] transition-all rounded-sm cursor-pointer text-base" style={{ fontFamily: 'var(--font-inter)', fontWeight: 500 }}>
                                    Contact Us
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Reviews Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-[#2B2B2B] mb-4 text-3xl md:text-[48px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                                Traveler Experiences
                            </h2>
                        </div>

                        <div className="max-w-[800px] mx-auto">
                            <blockquote className="text-center">
                                <p className="text-[#2B2B2B] leading-relaxed mb-6 text-lg md:text-[20px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400, fontStyle: 'italic', lineHeight: '1.7' }}>
                                    "Zimbabwe captured our hearts completely. The sheer power of Victoria Falls took our breath away, while Hwange's vast elephant herds and intimate walking safaris created memories we'll treasure forever. Tracking rhinos on foot in Matobo Hills was the adventure of a lifetime. The professionalism of our guides and the warmth of the Zimbabwean people made this journey truly special."
                                </p>

                                <footer className="text-[#6B6B6B] text-sm md:text-[15px]" style={{ fontFamily: 'var(--font-inter)' }}>
                                    — Adventure Traveler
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
                    <div className="max-w-[800px] mx-auto px-4 md:px-8 text-center">
                        <p className="text-[#6F7F63] uppercase tracking-wider mb-5 text-sm" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                            Explore More
                        </p>

                        <h2 className="text-[#2B2B2B] mb-6 text-3xl md:text-[52px]" style={{ fontFamily: 'var(--font-playfair-display)', fontWeight: 400 }}>
                            You May Also Like
                        </h2>

                        <p className="text-[#6B6B6B] leading-relaxed max-w-[650px] mx-auto text-base md:text-[18px]" style={{ fontFamily: 'var(--font-inter)', lineHeight: '1.8' }}>
                            Discover more incredible safari destinations across Southern Africa. Combine Zimbabwe with Zambia's South Luangwa, Botswana's Okavango Delta, or South Africa's Kruger for the ultimate multi-country African adventure.
                        </p>
                    </div>
                </section>
            </AnimatedSection>


            <ReviewsSection />
            <Footer />
        </div>
    );
}
