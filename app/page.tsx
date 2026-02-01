'use client';

import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnimatedSection, AnimatedImage, StaggeredContent, StaggerItem } from '../components/animations';
import { ExperienceCard } from '../components/ExperienceCard';
import { BlogCard } from '../components/BlogCard';
import { Play, X } from 'lucide-react';
import { ReviewsSection } from '../components/ReviewsSection';

export default function Home() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <Header />

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1761078206756-68d3023f3021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwc2F2YW5uYSUyMGFjYWNpYSUyMHRyZWUlMjBzdW5zZXR8ZW58MXx8fHwxNzY1OTUwNTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/50"></div>
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-8 text-left">
          <div className="max-w-[700px]">
            <h1 className="text-[#FAF7F2] mb-6 text-5xl md:text-6xl lg:text-[72px] font-playfair font-normal leading-[1.1] tracking-[-0.02em]">
              Luxury African Safaris
            </h1>

            <p className="text-[#EFE7DC] mb-10 leading-relaxed text-lg md:text-[20px] font-inter font-light max-w-[560px]">
              Bespoke, private safari journeys crafted for those seeking authentic wilderness experiences with uncompromising luxury.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => document.getElementById('highlights')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-[#6F7F63] text-[#FAF7F2] hover:bg-[#5f6e55] transition-all rounded-sm shadow-lg hover:shadow-xl cursor-pointer text-base font-inter font-medium"
              >
                Explore Safaris
              </button>

              <a
                href="/contact-us"
                className="px-8 py-4 border-2 border-[#FAF7F2] text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#2B2B2B] transition-all rounded-sm cursor-pointer text-base font-inter font-medium text-center"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Highlighted Destinations - Masai Mara & Serengeti */}
      <AnimatedSection direction="bottom">
        <section id="highlights" className="py-12 bg-[#FAF7F2]">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ExperienceCard
                image="https://images.unsplash.com/photo-1575550959106-5a7defe28b56?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                category="Highlights"
                title="Masai Mara"
                description="Iconic wildlife reserve in Kenya, famous for the Great Migration and Big Five safaris."
              />
              <ExperienceCard
                image="https://www.serengeti.com/assets/img/luxury-safari-tent-nomad-serengeti-safari-camp.jpg"
                category="Highlights"
                title="Serengeti"
                description="Vast plains of Tanzania, home to the Great Migration and immersive wildlife experiences."
              />
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Most Popular Holiday Destinations Section */}
      <AnimatedSection direction="bottom">
        <section className="py-16 md:py-32 bg-[#FAF7F2]" id="destinations">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="text-center mb-16">
              <h2 className="text-[#2B2B2B] mb-4 text-4xl md:text-[48px] font-playfair font-normal">
                Most Popular Holiday Destinations in Africa
              </h2>
              <p className="text-[#6B6B6B] max-w-[800px] mx-auto leading-relaxed" style={{ fontSize: '17px', fontFamily: 'var(--font-inter)', lineHeight: '1.7' }}>
                The world is now just a hop, skip and jump away and here’s how you can make your travel easier and better.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <ExperienceCard
                image="https://media.istockphoto.com/id/2184961146/photo/male-lion-climbs-down-riverbank-near-truck.webp?a=1&b=1&s=612x612&w=0&k=20&c=6IP0qa37X_gvs08p16NsaTqXgQnACAzQO2z5eHwnyY0="
                category="7 Nights 8 Days"
                title="Kenya Wildlife Safari"
                description="Discover the magic of the Kenyan savanna."
                href="/eastern-africa/kenya"
              />
              <ExperienceCard
                image="https://images.unsplash.com/photo-1579618904391-012a99fe25be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
                category="7 Nights 8 Days"
                title="Kenya Migration Safari"
                description="Witness the Great Migration from July to October."
                href="/eastern-africa/kenya"
              />
              <ExperienceCard
                image="https://images.unsplash.com/photo-1547970810-dc1eac37d174?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
                category="7 Nights 8 Days"
                title="Tanzanian Safari"
                description="Experience the best of Tanzania's wildlife and landscapes."
                href="eastern-africa/tanzania"
              />
              <ExperienceCard
                image="https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
                category="8 Nights 9 Days"
                title="Wonders of Namibia"
                description="Explore the stunning deserts and coastlines of Namibia."
                href="/southern-africa/namibia"
              />
              <ExperienceCard
                image="https://images.unsplash.com/photo-1484318571209-661cf29a69c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
                category="8 Nights 9 Days"
                title="Grand Tour of South Africa"
                description="From Cape Town to Kruger, a complete South African experience."
                href="/southern-africa/south-africa"
              />
              <ExperienceCard
                image="https://images.unsplash.com/photo-1539768942893-daf53e448371?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
                category="5 Nights 6 Days"
                title="Delightful Egypt"
                description="Welcome aboard on exciting and comprehensive tour to Egypt - 'The land of Nile'"
                href="northern-africa/egypt"
              />
              <ExperienceCard
                image="https://images.unsplash.com/photo-1507187632231-5beb21a654a2?q=80&w=1201&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                category="5 Nights 6 Days"
                title="Incredible Mauritius"
                description="Experience relaxation and adventure among sparkling blue waters and postcard-perfect beaches in the Indian Ocean."
                href="african-island/mauritius"
              />
              <ExperienceCard
                image="https://brookebeyond.com/wp-content/uploads/2017/10/IMG_2166.jpg"
                category="6 Nights 7 Days"
                title="Victoria Falls and Botswana Safari"
                description="Itinerary Flow : Maun to CKGR Khwai 3 Nights –Kasane 3 Night (Victoria Falls visit)"
                href="/southern-africa/botswana"
              />
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Why Home Away Tours N Treks Section */}
      <AnimatedSection direction="left">
        <section className="py-16 md:py-32 bg-[#EFE7DC]" id="about">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
              <div>
                <AnimatedImage>
                  <img
                    src="/homeawaytoursntreks_img.jpeg"
                    alt="Why choose us"
                    className="w-full h-[350px] md:h-[600px] object-cover rounded-sm shadow-2xl"
                  />
                </AnimatedImage>
              </div>

              <div>
                <h2 className="text-[#2B2B2B] mb-8 text-4xl md:text-[48px] font-playfair font-normal">
                  Why Home Away Tours N Treks?
                </h2>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-[#2B2B2B] text-xl font-playfair font-semibold mb-2">Ease</h3>
                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[16px] font-inter">
                      Our Holidays are co-created with our customers, ensuring suggestions and feedback are the basic of creating magical holidays.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[#2B2B2B] text-xl font-playfair font-semibold mb-2">Responsive</h3>
                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[16px] font-inter">
                      Our Holidays are co-created with our customers, ensuring suggestions and feedback are the basic of creating magical holidays.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[#2B2B2B] text-xl font-playfair font-semibold mb-2">Memorable Experiences</h3>
                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[16px] font-inter">
                      Our Holidays are co-created with our customers, ensuring suggestions and feedback are the basic of creating magical holidays.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[#2B2B2B] text-xl font-playfair font-semibold mb-2">Trusted Advisor</h3>
                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[16px] font-inter">
                      Our Holidays are co-created with our customers, ensuring suggestions and feedback are the basic of creating magical holidays.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[#2B2B2B] text-xl font-playfair font-semibold mb-2">Recognize & Connect</h3>
                    <p className="text-[#6B6B6B] leading-[1.8] text-base md:text-[16px] font-inter">
                      Our Holidays are co-created with our customers, ensuring suggestions and feedback are the basic of creating magical holidays.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Familiar Faces Section */}
      {/* <AnimatedSection direction="right">
        <section className="py-16 md:py-32 bg-[#FAF7F2]">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
              <div>
                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                  Personal Stories
                </p>

                <h2 className="text-[#2B2B2B] mb-6 text-4xl md:text-[48px] font-playfair font-normal">
                  Familiar Faces on Safari
                </h2>

                <p className="text-[#2B2B2B] mb-5 text-base md:text-[17px] font-inter leading-[1.8]">
                  Our safaris create lasting connections—not just with the land and wildlife, but with the people who call this remarkable continent home. Meet the guides, trackers, and conservation heroes who make every journey unforgettable.
                </p>

                <p className="text-[#6B6B6B] text-base md:text-[17px] font-inter leading-[1.8]">
                  Many of our guests return year after year, building relationships with local communities and witnessing the impact of responsible tourism firsthand.
                </p>
              </div>

              <div>
                <AnimatedImage>
                  <img
                    src="https://images.unsplash.com/photo-1765706730243-b8964b3d5692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3VyaXN0JTIwd2F0Y2hpbmclMjB3aWxkbGlmZXxlbnwxfHx8fDE3NjU5NTExMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Safari guest with wildlife"
                    className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                  />
                </AnimatedImage>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection> */}

      {/* Video Section */}
      <AnimatedSection direction="bottom">
        <section className="py-16 md:py-32 bg-[#FAF7F2]">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div>
                <p className="text-[#6F7F63] uppercase tracking-wider mb-4 text-xs font-inter font-semibold">
                  Watch & Explore
                </p>

                <h2 className="text-[#2B2B2B] mb-6 text-4xl md:text-[48px] font-playfair font-normal">
                  Great Safari Videos
                </h2>

                <p className="text-[#6B6B6B] text-base md:text-[17px] font-inter leading-[1.8]">
                  Immerse yourself in the sights and sounds of the African wilderness. Our video collection showcases the incredible wildlife encounters, breathtaking landscapes, and authentic safari experiences that await you.
                </p>
              </div>

              <div
                className="relative group cursor-pointer"
                onClick={() => setIsVideoOpen(true)}
              >
                <AnimatedImage>
                  <img
                    src="https://img.youtube.com/vi/iE9bynFwDXY/maxresdefault.jpg"
                    alt="Safari video"
                    className="w-full h-[300px] md:h-[450px] object-cover rounded-sm shadow-2xl"
                  />
                </AnimatedImage>

                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all rounded-sm flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-[#FAF7F2] flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
                    <Play className="text-[#2B2B2B] ml-1" size={32} fill="#2B2B2B" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Safari Reviews Section (Ready for Google Sync) */}
      <AnimatedSection direction="left">
        <section className="py-16 md:py-32 bg-[#EFE7DC]">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div>
                <AnimatedImage>
                  <img
                    src="https://images.unsplash.com/photo-1608716366999-bbc84765f0c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaXJhZmZlJTIwYWZyaWNhJTIwd2lsZGxpZmV8ZW58MXx8fHwxNzY1OTUxMTAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Guest interacting with wildlife"
                    className="w-full h-[350px] md:h-[550px] object-cover rounded-sm shadow-2xl"
                  />
                </AnimatedImage>
              </div>

              <div>
                <h2 className="text-[#2B2B2B] mb-6 text-4xl md:text-[48px] font-playfair font-normal">
                  Safari Reviews
                </h2>

                {/* Data Injection Point for Google Reviews Sync */}
                <div id="google-reviews-sync-container" className="hidden">
                  {/* Dynamic reviews will be populated here */}
                </div>

                <blockquote className="mb-8">
                  <p className="text-[#2B2B2B] leading-relaxed mb-6" style={{ fontSize: '20px', fontFamily: 'var(--font-playfair-display)', fontWeight: 400, fontStyle: 'italic', lineHeight: '1.7' }}>
                    "Our verified traveler reviews reflect our commitment to excellence. See what our guests are saying about their unforgettable journeys."
                  </p>

                  <footer className="text-[#6B6B6B]" style={{ fontSize: '15px', fontFamily: 'var(--font-inter)' }}>
                    — Google Reviews Certified
                  </footer>
                </blockquote>

                <button className="px-8 py-4 border-2 border-[#6F7F63] text-[#6F7F63] hover:bg-[#6F7F63] hover:text-[#FAF7F2] transition-all rounded-sm cursor-pointer" style={{ fontSize: '16px', fontFamily: 'var(--font-inter)', fontWeight: 500 }}>
                  Read More Reviews
                </button>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Certificates & Client Trust Section */}
      <AnimatedSection direction="bottom">
        <section className="py-16 md:py-24 bg-[#e7e4e1]">
          <div className="max-w-[1200px] mx-auto px-8 text-center">
            <h2 className="text-[#2B2B2B] mb-12 text-3xl md:text-4xl font-playfair font-normal">
              Accreditations & Trust
            </h2>
            <div className="flex flex-wrap justify-center gap-12 items-center">
              <div className="flex flex-col items-center max-w-[200px]">
                <div className="w-24 h-24 bg-[#FAF7F2] rounded-full flex items-center justify-center mb-4 shadow-sm text-[#2B2B2B] font-playfair font-bold text-xl">
                  100%
                </div>
                <p className="text-[#2B2B2B] font-playfair text-lg font-medium mb-1">Satisfied Guests</p>
                <p className="text-[#6B6B6B] text-sm font-inter">Consistently top-rated experiences.</p>
              </div>
              <div className="flex flex-col items-center max-w-[200px]">
                <div className="w-24 h-24 bg-[#FAF7F2] rounded-full flex items-center justify-center mb-4 shadow-sm text-[#2B2B2B] font-playfair font-bold text-xl">
                  KATO
                </div>
                <p className="text-[#2B2B2B] font-playfair text-lg font-medium mb-1">Certified Member</p>
                <p className="text-[#6B6B6B] text-sm font-inter">Kenya Association of Tour Operators.</p>
              </div>
              <div className="flex flex-col items-center max-w-[200px]">
                <div className="w-24 h-24 bg-[#FAF7F2] rounded-full flex items-center justify-center mb-4 shadow-sm text-[#2B2B2B] font-playfair font-bold text-xl">
                  TATO
                </div>
                <p className="text-[#2B2B2B] font-playfair text-lg font-medium mb-1">Certified Member</p>
                <p className="text-[#6B6B6B] text-sm font-inter">Tanzania Association of Tour Operators.</p>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      <ReviewsSection />

      <Footer />

      {/* Video Modal */}
      {isVideoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 md:p-8 backdrop-blur-sm"
          onClick={() => setIsVideoOpen(false)}
        >
          <button
            onClick={() => setIsVideoOpen(false)}
            className="absolute top-4 right-4 z-50 text-white/70 hover:text-white transition-colors p-2"
          >
            <X size={40} />
          </button>

          <div
            className="relative w-full max-w-6xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src="https://www.youtube.com/embed/iE9bynFwDXY?autoplay=1&start=7"
              title="Great Safari Videos"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}
