'use client';

import React from 'react';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { AnimatedSection, AnimatedImage, StaggeredContent, StaggerItem } from '../../../components/animations';
import { ReviewsSection } from '../../../components/ReviewsSection';

export default function Kenya() {
    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            <Header />

            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1579618904391-012a99fe25be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/50"></div>
                </div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-8 text-left">
                    <div className="max-w-[800px]">
                        <h1 className="text-[#FAF7F2] mb-6 text-5xl md:text-6xl lg:text-[72px] font-playfair font-normal leading-[1.1] tracking-[-0.02em]">
                            Kenya Migration Safari
                        </h1>

                        <p className="text-[#EFE7DC] mb-4 leading-relaxed text-lg md:text-2xl font-inter font-light">
                            7 Nights 8 Days - July to October
                        </p>

                        <p className="text-[#EFE7DC] leading-relaxed text-base md:text-lg font-inter font-light">
                            Tour Duration: 7 Nights 8 Days
                        </p>
                    </div>
                </div>
            </section>

            {/* Tour Overview Section */}
            <AnimatedSection direction="bottom">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="max-w-[900px] mx-auto">
                            <h2 className="text-[#2B2B2B] mb-8 text-3xl md:text-[48px] font-playfair font-normal">
                                Kenya Migration Safari - Ex Nairobi 7 Nights 8 Days - July to October
                            </h2>

                            <div className="mb-12">
                                <h3 className="text-[#2B2B2B] mb-6 text-2xl md:text-[28px] font-playfair font-normal">
                                    Itinerary Flow:
                                </h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[18px] font-inter">
                                    1 Night Nairobi-1 Night Amboseli (1 Full Game Drive)- 2 Nights Elementaita (Lake Nakuru Game Drive & Lake Naivasha Boat Ride) - 3 Nights Masaimara (2 full day Game drives)
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Unique Points Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <AnimatedImage delay={0.2}>
                                <img
                                    src="https://images.unsplash.com/photo-1564760055775-d63b17a55c44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                                    alt="Kenya safari wildlife"
                                    className="w-full h-[350px] md:h-[600px] object-cover rounded-sm shadow-2xl"
                                />
                            </AnimatedImage>

                            <AnimatedSection direction="left" delay={0.3}>
                                <div>
                                    <h2 className="text-[#2B2B2B] mb-8 text-3xl md:text-[48px] font-playfair font-normal">
                                        Tour's Unique Points
                                    </h2>

                                    <div className="space-y-4">
                                        <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">• Amboseli Game Drive</p>
                                        <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">• Elementaita on lake stay</p>
                                        <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">• Naivasha Boat Ride</p>
                                        <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">• Lake Nakuru Game Drive</p>
                                        <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">• 3 nights in Masai Mara inside conservancy with 2 full day game drives</p>
                                        <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">• Transfers & safari by Pop up roof Land Cruiser</p>
                                        <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">• Top Silver rated, safari zone specialist Driver cum Guide</p>
                                        <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">• Masai Village Visit (Optional)</p>
                                        <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">• Hot Air Balloon Safari (Optional)</p>
                                    </div>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Day-wise Itinerary Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <h2 className="text-[#2B2B2B] mb-12 text-center text-3xl md:text-[48px] font-playfair font-normal">
                            Day wise Itinerary :
                        </h2>

                        <div className="max-w-[900px] mx-auto space-y-10">
                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-medium">Day 1: Nairobi</h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Arrive in Nairobi and check into your hotel.</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Dinner & Overnight at Nairobi</p>
                            </div>

                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-medium">Day 2: Amboseli National Park - 225 Km Approx 4.5 Hrs</h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Depart from Nairobi and head to Amboseli National Park, known for its stunning views of Mount Kilimanjaro.</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Arrive in Amboseli and check into your lodge.</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Lunch at Resort</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Afternoon Game Drive till Sunset</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Enjoy a relaxing evening at your lodge in Amboseli.</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Dinner & Overnight at Amboseli</p>
                            </div>

                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-medium">Day 3: Amboseli - Lake Elementaita 344 km – 6.5 hrs (dependent on traffic & speedometer)</h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Enjoy Early Morning Amboseli game drive</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Breakfast at Amboseli Resort & Start for Elementaita</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Lunch on the way</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Check into your accommodation and take some time to relax and enjoy the beautiful surroundings.</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Dinner & Overnight at Elementaita</p>
                            </div>

                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-medium">Day 4: Lake Elementaita</h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- After breakfast Full Day Excursion to Lake Nakuru National Park for a game drive with packed lunch</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Dinner & Spend the night at your Elementaita lodge.</p>
                            </div>

                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-medium">Day 5: Elementaita - Maasai Mara (330 km – 4 hrs 15 mins dependent on traffic & speedometer)</h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Depart from Elementaita and head to the renowned Maasai Mara National Reserve.</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Naivasha Boat Ride on way</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Check in at Masai Mara Camp & Enjoy a traditional Maasai cultural experience in the evening.</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Dinner & Over night at Masai Mara.</p>
                            </div>

                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-medium">Day 6 & 7: Maasai Mara Game Drive</h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Wake up early for a sunrise game drive to witness the animals at their most active.</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Embark on a full day game drive in the Maasai Mara, known for its abundant wildlife, including the famous wildebeest migration.</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Spend the day exploring the vast Maasai Mara reserve, with additional game drives or optional activities such as hot air balloon safaris (if available).</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Enjoy a farewell dinner at your lodge and relish your final night in Maasai Mara.</p>
                            </div>

                            <div>
                                <h3 className="text-[#2B2B2B] mb-4 text-xl md:text-2xl font-playfair font-medium">Day 8: Departure for Nairobi Airport</h3>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- After breakfast, depart from Maasai Mara and drive back to Nairobi.</p>
                                <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">- Reach Nairobi and transfer to the airport for your onward journey.</p>
                            </div>

                            <p className="text-[#6B6B6B] text-sm italic font-inter">* B/L/D-Breakfast/Lunch/Dinner * PL-Packed Lunch</p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Accommodation Details Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <h2 className="text-[#2B2B2B] mb-12 text-center text-3xl md:text-[48px] font-playfair font-normal">
                            Accommodation Details
                        </h2>
                        <div className="max-w-[800px] mx-auto space-y-4">
                            <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">• Amboseli: Near Gate</p>
                            <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">• Lake Elementaita: On Lake</p>
                            <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">• Masaimara: 1 night near gate & 2 nights Inside conservancy</p>
                            <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">• Nairobi: City Centre or Near Airport</p>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Inclusions & Exclusions Section */}
            <AnimatedSection direction="right">
                <section className="py-16 md:py-32 bg-[#FAF7F2]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
                            <div>
                                <h2 className="text-[#2B2B2B] mb-8 text-2xl md:text-[36px] font-playfair font-normal">
                                    Inclusions
                                </h2>
                                <div className="space-y-3">
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• 7 nights accommodation at hotels/lodges/game reserves mentioned or similar.</p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• Total transfers & safari by Pop up Roof Safari Land Cruiser (7 Adults in each Vehicle) & KTB Awarded driver cum guide.</p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• Day 1 Dinner to Day 8 Breakfast</p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• Meals, coach tours, transfers, entrance fees, excursions, sightseeing and surface transportation as mentioned in the itinerary.</p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• 2 Lt Water per person per day (Hotel + Safari)</p>
                                </div>
                            </div>

                            <div>
                                <h2 className="text-[#2B2B2B] mb-8 text-2xl md:text-[36px] font-playfair font-normal">
                                    Exclusions
                                </h2>
                                <div className="space-y-3">
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• International & Domestic Economy Airfare</p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• Kenya Visa & Travel Insurance</p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• Yellow fever vaccination & Polio minimum 15 Days prior to the departure is mandatory for travel to Kenya</p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• Porterage at hotels/lodges/game reserves, airports, laundry, wines, mineral water, telephone charges, items of personal nature</p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• GST on taxable amount on gross land invoice will be applicable</p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• TCS declaration is mandatory</p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• Optional & Add-on excursions unless mentioned otherwise</p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• Compulsory minimum $5 per person per day tips to driver & guides</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Payment Terms & Cancellation Section */}
            <AnimatedSection direction="left">
                <section className="py-16 md:py-32 bg-[#EFE7DC]">
                    <div className="max-w-[1200px] mx-auto px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
                            <div>
                                <h2 className="text-[#2B2B2B] mb-8 text-2xl md:text-[36px] font-playfair font-normal">
                                    Payment Terms
                                </h2>
                                <div className="space-y-3">
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• 40% advance at the time of booking</p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• 30% advance 90 days prior to the departure</p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• Final payment 45 days prior to the departure</p>
                                </div>
                            </div>

                            <div>
                                <h2 className="text-[#2B2B2B] mb-8 text-2xl md:text-[36px] font-playfair font-normal">
                                    Cancellation Policies
                                </h2>
                                <div className="space-y-3">
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• After the confirmation – 35%</p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• 60 working days or more prior to the tour departure – 50%</p>
                                    <p className="text-[#2B2B2B] leading-[1.8] text-base font-inter">• Within 30 days prior to the tour departure – 100% cancellation charges</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            {/* Tour Diary Section */}
            {/* <AnimatedSection direction="bottom">
                <section
                    className="py-20 md:py-40"
                    style={{ background: "linear-gradient(135deg, #D4E8CE 0%, #B8D4A8 100%)" }}
                >
                    <div className="max-w-[800px] mx-auto px-8 text-center">
                        <h2 className="text-[#2B2B2B] mb-6 text-4xl md:text-[52px] font-playfair font-medium">
                            OUR TOUR DIARY
                        </h2>

                        <p className="text-[#6B6B6B] max-w-[650px] mx-auto text-base md:text-lg font-inter">
                            Follow our journey and discover stories from the heart of Kenya's wilderness.
                            Experience the magic through the eyes of our travelers.
                        </p>
                    </div>
                </section>
            </AnimatedSection> */}

            <ReviewsSection />
            <Footer />
        </div>
    );
}

