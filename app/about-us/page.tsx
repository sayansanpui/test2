'use client';

import React from 'react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import Link from 'next/link';
import { AnimatedSection, AnimatedImage, StaggeredContent, StaggerItem } from '../../components/animations';
import { ReviewsSection } from '../../components/ReviewsSection';

export default function AboutUs() {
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
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/50"></div>
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-8 text-left">
          <div className="max-w-[700px]">
            <h1 className="text-[#FAF7F2] mb-6 text-5xl md:text-6xl lg:text-[72px] font-playfair font-normal leading-[1.1] tracking-[-0.02em]">
              About Us
            </h1>

            <p className="text-[#EFE7DC] mb-10 leading-relaxed text-lg md:text-[20px] font-inter font-light max-w-[560px]">
              Travel beyond the brochure. Travel with a story. Travel with HomeAway.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <AnimatedSection direction="bottom">
        <section className="py-16 md:py-32 bg-[#FAF7F2]">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="max-w-[900px] mx-auto">
              <div className="space-y-8">
                <p className="text-[#2B2B2B] leading-[1.8] text-lg md:text-[20px] font-inter">
                  At HomeAway Tours & Treks, we believe travel is more than ticking destinations off a map—it's about stories, raw experiences and the joy of being close to nature. We specialize in authentic African safari journeys, with a strong focus on Kenya & Tanzania, where wildlife roams free and every sunrise feels like a new adventure.
                </p>

                <p className="text-[#2B2B2B] leading-[1.8] text-lg md:text-[20px] font-inter">
                  With years of destination expertise, we curate a wide range of safari experiences including group departures, luxury private safaris, camping adventures, photography tours, corporate incentive trips, and beach extensions across the Kenyan & Tanzanian coastlines. Each journey is designed with personal attention, providing an immersive understanding of wildlife, landscapes, culture, and conservation.
                </p>

                <p className="text-[#2B2B2B] leading-[1.8] text-lg md:text-[20px] font-inter">
                  Our team works closely with trusted lodges, national parks, guides, and conservation-driven partners to ensure every traveler enjoys a safe, enriching, and sustainable travel experience. Whether you're seeking the thrill of the Great Migration, a peaceful beach getaway, or a once-in-a-lifetime close encounter with the Big Five—HomeAway Tours & Treks brings Africa to life in the most meaningful way.
                </p>

                <p className="text-[#2B2B2B] leading-[1.8] text-lg md:text-[20px] font-inter">
                  Travel beyond the brochure. Travel with a story. Travel with HomeAway.
                </p>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Image + Text Section */}
      <section className="py-16 md:py-32 bg-[#EFE7DC]">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <AnimatedImage>
              <div>
                <img
                  src="https://images.unsplash.com/photo-1516426122078-c23e76319801?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                  alt="African safari landscape"
                  className="w-full h-[350px] md:h-[600px] object-cover rounded-sm shadow-2xl"
                />
              </div>
            </AnimatedImage>

            <AnimatedSection direction="right" delay={0.2}>
              <div>
                <h2 className="text-[#2B2B2B] mb-6 text-4xl md:text-[48px] font-playfair font-normal">
                  Our Expertise
                </h2>

                <div className="space-y-5">
                  <p className="text-[#2B2B2B] leading-[1.8] text-base md:text-[17px] font-inter">
                    With years of destination expertise, we curate a wide range of safari experiences including group departures, luxury private safaris, camping adventures, photography tours, corporate incentive trips, and beach extensions across the Kenyan & Tanzanian coastlines.
                  </p>

                  <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                    Each journey is designed with personal attention, providing an immersive understanding of wildlife, landscapes, culture, and conservation.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Conservation Section */}
      <section className="py-16 md:py-32 bg-[#FAF7F2]">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <AnimatedSection direction="left">
              <div>
                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                  Our Commitment
                </p>

                <h2 className="text-[#2B2B2B] mb-6 text-4xl md:text-[48px] font-playfair font-normal">
                  Sustainable & Enriching
                </h2>

                <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                  Our team works closely with trusted lodges, national parks, guides, and conservation-driven partners to ensure every traveler enjoys a safe, enriching, and sustainable travel experience.
                </p>

                <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                  Whether you're seeking the thrill of the Great Migration, a peaceful beach getaway, or a once-in-a-lifetime close encounter with the Big Five—HomeAway Tours & Treks brings Africa to life in the most meaningful way.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedImage delay={0.3}>
              <div>
                <img
                  src="https://images.unsplash.com/photo-1549366021-9f761d450615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                  alt="Wildlife conservation"
                  className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                />
              </div>
            </AnimatedImage>
          </div>
        </div>
      </section>

      {/* Community & Impact Section (Moved from Home) */}
      <AnimatedSection direction="right">
        <section className="py-16 md:py-32 bg-[#FAF7F2]">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div>
                <AnimatedImage>
                  <img
                    src="https://images.unsplash.com/photo-1585847812247-4482e9f6f0cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY2hpbGRyZW4lMjBzY2hvb2x8ZW58MXx8fHwxNzY1OTUxMTAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Community impact"
                    className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                  />
                </AnimatedImage>
              </div>

              <div>
                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                  Giving Back
                </p>

                <h2 className="text-[#2B2B2B] mb-6 text-4xl md:text-[48px] font-playfair font-normal">
                  Community & Conservation
                </h2>

                <p className="text-[#2B2B2B] leading-[1.8] mb-5 text-base md:text-[17px] font-inter">
                  We're committed to making a lasting positive impact. Through partnerships with local communities, we support education initiatives, wildlife conservation projects, and sustainable development programs.
                </p>

                <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[17px] font-inter">
                  A portion of every safari goes directly toward protecting endangered species and empowering the people who live alongside Africa's most precious wildlife. Travel with purpose, leave with pride.
                </p>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Our Partners Section */}
      <AnimatedSection direction="bottom">
        <section className="py-16 md:py-32 bg-[#EFE7DC]">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="text-center mb-16">
              <h2 className="text-[#2B2B2B] mb-4 text-4xl md:text-[48px] font-playfair font-normal">
                Our Partners
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 items-center justify-center">
              {[
                'Angama-logo_imresizer.jpg',
                'Asilia-Logo-09-18-Pa..._imresizer.jpg',
                'ElewanaCollection-GS_imresizer.jpg',
                'JWMarriott.svg_imresizer.jpg',
                'Kempinski_Hotels_&_R..._imresizer.jpg',
                'Ol-Tukai-Lodge-Logo_imresizer.jpg',
                'Sarova-corporate-log..._imresizer.jpg',
                'Serena_Hotels_Logo_imresizer.jpg',
                'andBeyondLogo_imresizer.jpg',
                'sentrim-hotels-and-l..._imresizer.jpg',
                'the-melia-collection_imresizer.jpg',
                'the-ritz-carlton-log..._imresizer.jpg'
              ].map((logo, index) => (
                <div key={index} className="bg-white p-4 rounded-sm shadow-sm flex items-center justify-center hover:shadow-md transition-all duration-300 h-[100px]">
                  <img
                    src={`/AP_logo/${logo}`}
                    alt="Partner logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              ))}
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
              backgroundImage: `url('https://images.unsplash.com/photo-1523805009345-7448845a9e53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
          </div>

          <div className="relative z-10 max-w-[1200px] mx-auto px-8 w-full">
            <div className="max-w-[600px]">
              <h2 className="text-[#FAF7F2] mb-5 text-4xl md:text-[52px] font-playfair font-normal leading-[1.2]">
                Ready to Explore Africa?
              </h2>

              <p className="text-[#EFE7DC] leading-[1.7] mb-10 text-lg md:text-[18px] font-inter">
                Let us craft your perfect safari experience with personal attention to every detail.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                {/* <button className="px-8 py-4 bg-[#6F7F63] text-[#FAF7F2] hover:bg-[#5f6e55] transition-all rounded-sm shadow-lg hover:shadow-xl cursor-pointer text-base font-inter font-medium">
                  Plan Your Safari
                </button> */}

                <Link href="/contact-us" className="px-8 py-4 border-2 border-[#FAF7F2] text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#2B2B2B] transition-all rounded-sm cursor-pointer text-base font-inter font-medium flex items-center justify-center">
                  Contact Us
                </Link>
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
