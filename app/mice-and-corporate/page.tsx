'use client';

import React from 'react';
import { Header } from '../../components/Header';
import Link from 'next/link';
import { Footer } from '../../components/Footer';

export default function MiceAndCorporate() {
    return (
        <div className="min-h-screen bg-white">
            <Header />

            {/* Top Contact Bar - Dark background to support the white text of the fixed header */}
            <div className="pt-32 bg-[#2B2B2B] border-b border-gray-800">
                <div className="max-w-[1200px] mx-auto px-8 py-4 flex flex-col md:flex-row justify-between items-center text-sm font-inter text-gray-300">
                    <div className="mb-2 md:mb-0">
                        Email:info@homeawaytoursntreks.in
                    </div>
                    <div>
                        Call: +91-86172 83351 | +91-97340 12080 | +91-98364 78992
                    </div>
                </div>
            </div>

            {/* Corporate Hero Section */}
            <section className="relative bg-slate-900 text-white py-40 px-8 overflow-hidden">
                <div className="absolute inset-0 w-full h-full">
                    <img
                        src="https://images.unsplash.com/photo-1553028826-f4804a6dba3b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        alt="Corporate Travel"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50"></div>
                </div>
                <div className="relative z-10 max-w-[1200px] mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-playfair mb-6 tracking-tight">
                        Corporate Travel
                    </h1>
                </div>
            </section>

            {/* Main Content Section */}
            <section className="py-20 px-8 max-w-[1000px] mx-auto font-inter text-[#2B2B2B] leading-relaxed text-lg">
                <div className="space-y-8 text-justify">
                    <p>
                        The Tourism Industry in India has developed by leaps and bounds with everyone from the Government to the Private players pitching in and playing their part.But the industry itself is a huge one with several sub-industry categories like medical tourism, ecotourism, MICE (Meetings, Incentives, Conferences and Exhibitions), rural tourism etc. Of these, the MICE market has been receiving special attention courtesy the growing corporate culture in India. The MICE market refers to a specialized niche of group tourism dedicated to planning, booking, and facilitating conferences, seminars, and other events, which is a big moneymaker in the travel industry.Corporate Incentive Travel are proven business tools for motivating teams and individuals towards a desired behavior. Time-tested to drive sales, enhance employee engagement, boost morale and promote corporate loyalty,these have helped countless companies achieve their biggest business objectives. MICE travel involves a number of components, and agents working in this field must provide a full range of travel and conference services for large and small groups and events of shorter and longer duration. When it comes to understanding which type of MICE travel you'll be booking with your agent, it's important to understand the different terms that comprise the acronym. While meeting and conference travel may sound similar, for instance, the slight differences between them will be important when explaining your needs to your agent.
                    </p>

                    <p>
                        We at Homeaway Tours n Treks offer world class MICE related services for corporates,clubs,institutions,etc throughout the year for leading corporates.
                    </p>
                </div>
            </section>

            {/* Contact Details Section */}
            <section className="bg-[#f1f5f9] py-16 px-8 text-center border-t border-gray-100">
                <div className="max-w-[1200px] mx-auto">
                    <h2 className="text-2xl font-playfair mb-4 text-[#2B2B2B]">
                        For Details Call: +91-97340 12080 | +91-98364 78992 | +91-90077 14331
                    </h2>
                    <p className="text-xl font-inter text-[#475569]">
                        Email: info@homeawaytoursntreks.com
                    </p>

                    <div className="mt-12">
                        <Link
                            href="/contact-us"
                            className="inline-block bg-[#0f172a] text-white px-10 py-4 text-sm uppercase tracking-widest hover:bg-[#1e293b] transition-all"
                        >
                            enquiry Us
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
