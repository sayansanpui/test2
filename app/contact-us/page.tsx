'use client';

import React from 'react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import Link from 'next/link';
import { AnimatedSection, StaggeredContent, StaggerItem } from '../../components/animations';
import { ReviewsSection } from '../../components/ReviewsSection';

export default function ContactUs() {
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    return (
        <div className="min-h-screen bg-white">
            <Header />

            {/* Top Contact Bar */}
            <div className="pt-32 bg-[#2B2B2B] border-b border-gray-800">
                <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm font-inter text-gray-300 gap-2 md:gap-0">
                    <div>
                        Email: info@homeawaytoursntreks.in
                    </div>
                    <div className="text-center md:text-right">
                        Call: +91-86172 83351 | +91-97340 12080
                    </div>
                </div>
            </div>

            {/* Title Section */}
            <AnimatedSection direction="bottom">
                <section className="bg-slate-900 text-white py-16 md:py-24 px-4 md:px-8">
                    <div className="max-w-[1200px] mx-auto text-center">
                        <h1 className="text-4xl md:text-6xl font-playfair mb-6 tracking-tight">
                            Contact Us
                        </h1>
                    </div>
                </section>
            </AnimatedSection>

            {/* Main Content Section */}
            <AnimatedSection direction="bottom" delay={0.2}>
                <section className="py-12 md:py-20 px-4 md:px-8 max-w-[1000px] mx-auto font-inter text-[#2B2B2B] leading-relaxed text-base md:text-lg">
                    <div className="space-y-12 text-center">
                        <h2 className="text-2xl md:text-3xl font-playfair">Registered Address</h2>

                        <StaggeredContent className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 text-left">
                            <StaggerItem>
                                <div className="bg-[#f1f5f9] p-6 md:p-8 rounded-sm shadow-sm hover:shadow-md transition-shadow">
                                    <p className="text-[#2B2B2B] leading-relaxed">
                                        <strong className="block mb-2 text-lg">India Office:</strong>
                                        130, Krishnanagar Road<br />
                                        Kamala Estate, Beside HDFC Bank Colony More,<br />
                                        Barasat, Kolkata-700126
                                    </p>
                                </div>
                            </StaggerItem>

                            <StaggerItem>
                                <div className="bg-[#f1f5f9] p-6 md:p-8 rounded-sm shadow-sm hover:shadow-md transition-shadow">
                                    <p className="text-[#2B2B2B] leading-relaxed">
                                        <strong className="block mb-2 text-lg">Kenya Office:</strong>
                                        Kenyatta Road, Pavilion Building<br />
                                        Along Thika Road Box 3815- 00100 Nairobi, Kenya
                                    </p>
                                </div>
                            </StaggerItem>
                        </StaggeredContent>

                        <div className="space-y-4 pt-8 border-t border-gray-100 max-w-[800px] mx-auto">
                            <div className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-8">
                                <p>Call: +91-86172 83351</p>
                                <span className="hidden md:block text-gray-300">|</span>
                                <p>+91-97340 12080</p>
                                <span className="hidden md:block text-gray-300">|</span>
                                <p>+91-98364 78992</p>
                            </div>
                            <p>
                                FAX: 033-28263164
                            </p>
                            <p>
                                Email: info@homeawaytoursntreks.in
                            </p>
                            <p>
                                Web: www.homeawaytoursntreks.in
                            </p>
                        </div>

                        {/* Inline Contact Form */}
                        <div className="mt-12 md:mt-16 max-w-lg mx-auto text-left bg-white p-6 md:p-10 rounded-sm shadow-lg border border-gray-100">
                            <h3 className="text-2xl font-playfair mb-6 text-[#2B2B2B] text-center">Enquire Now</h3>

                            <form className="space-y-4" onSubmit={async (e) => {
                                e.preventDefault();
                                setIsSubmitting(true);
                                const form = e.currentTarget;
                                const name = (form.elements.namedItem('name') as HTMLInputElement).value;
                                const email = (form.elements.namedItem('email') as HTMLInputElement).value;
                                const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;

                                try {
                                    const response = await fetch('/api/contact', {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({ name, email, message }),
                                    });

                                    if (response.ok) {
                                        // alert('Message sent successfully!');
                                        form.reset();
                                    } else {
                                        alert('Failed to send message. Please try again.');
                                    }
                                } catch (error) {
                                    console.error('Error submitting form:', error);
                                    alert('An error occurred. Please try again.');
                                } finally {
                                    setIsSubmitting(false);
                                }
                            }}>
                                <div>
                                    <label htmlFor="name" className="block text-sm font-inter text-gray-700 mb-1">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        className="w-full border border-gray-300 rounded-sm px-4 py-3 focus:outline-none focus:border-[#6F7F63] font-inter"
                                        placeholder="Your Name"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-inter text-gray-700 mb-1">Email ID</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        className="w-full border border-gray-300 rounded-sm px-4 py-3 focus:outline-none focus:border-[#6F7F63] font-inter"
                                        placeholder="Your Email"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-inter text-gray-700 mb-1">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={4}
                                        className="w-full border border-gray-300 rounded-sm px-4 py-3 focus:outline-none focus:border-[#6F7F63] font-inter resize-none"
                                        placeholder="How can we help you?"
                                        required
                                        disabled={isSubmitting}
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-[#6F7F63] text-white py-3 rounded-sm font-medium font-inter hover:bg-[#5f6e55] transition-colors shadow-md mt-2 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Sending...
                                        </>
                                    ) : (
                                        'Send Message'
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </section>
            </AnimatedSection>

            <ReviewsSection />
            <Footer />
        </div>
    );
}
