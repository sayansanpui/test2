import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Linkedin, Youtube, Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-[#2B2B2B] text-[#FAF7F2] py-20 border-t border-[#3B3B3B]">
            <div className="max-w-[1400px] mx-auto px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Column 1: Brand & About */}
                    <div className="space-y-6">
                        <Link href="/" className="block">
                            <Image
                                src="/home_away_logo_white.png"
                                alt="Homeaway Tours n Treks"
                                width={180}
                                height={50}
                                className="object-contain"
                            />
                        </Link>
                        <p className="text-[#EFE7DC] opacity-80 leading-relaxed max-w-sm" style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>
                            Creating unforgettable African safari experiences with unmatched luxury and authenticity. Discover the magic of the wild with us.
                        </p>
                        <div className="flex items-center gap-4">
                            <Link href="https://www.facebook.com/Homeaway25/" target="_blank" rel="noopener noreferrer" className="p-2 bg-[#FAF7F2]/10 rounded-full hover:bg-[#FAF7F2]/20 transition-all text-[#FAF7F2]">
                                <Facebook size={18} />
                            </Link>
                            <Link href="https://www.instagram.com/homeaway_toursntreks/" target="_blank" rel="noopener noreferrer" className="p-2 bg-[#FAF7F2]/10 rounded-full hover:bg-[#FAF7F2]/20 transition-all text-[#FAF7F2]">
                                <Instagram size={18} />
                            </Link>
                            <Link href="https://www.linkedin.com/company/homeawaytoursntreks/" target="_blank" rel="noopener noreferrer" className="p-2 bg-[#FAF7F2]/10 rounded-full hover:bg-[#FAF7F2]/20 transition-all text-[#FAF7F2]">
                                <Linkedin size={18} />
                            </Link>
                            <Link href="#" target="_blank" rel="noopener noreferrer" className="p-2 bg-[#FAF7F2]/10 rounded-full hover:bg-[#FAF7F2]/20 transition-all text-[#FAF7F2]">
                                <Youtube size={18} />
                            </Link>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="mb-6 text-[#FAF7F2] font-semibold text-lg" style={{ fontFamily: 'var(--font-inter)' }}>
                            Quick Links
                        </h4>
                        <ul className="space-y-4">
                            <li><Link href="/" className="text-[#EFE7DC] opacity-80 hover:opacity-100 transition-opacity inline-flex items-center gap-2" style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Home</Link></li>
                            <li><Link href="/about-us" className="text-[#EFE7DC] opacity-80 hover:opacity-100 transition-opacity inline-flex items-center gap-2" style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>About Us</Link></li>
                            <li><Link href="/mice-and-corporate" className="text-[#EFE7DC] opacity-80 hover:opacity-100 transition-opacity inline-flex items-center gap-2" style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Mice & Corporate</Link></li>
                            <li><Link href="/gallery/images" className="text-[#EFE7DC] opacity-80 hover:opacity-100 transition-opacity inline-flex items-center gap-2" style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Gallery</Link></li>
                            <li><Link href="/contact-us" className="text-[#EFE7DC] opacity-80 hover:opacity-100 transition-opacity inline-flex items-center gap-2" style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Top Destinations */}
                    <div>
                        <h4 className="mb-6 text-[#FAF7F2] font-semibold text-lg" style={{ fontFamily: 'var(--font-inter)' }}>
                            Top Destinations
                        </h4>
                        <ul className="space-y-4">
                            <li><Link href="/eastern-africa/kenya" className="text-[#EFE7DC] opacity-80 hover:opacity-100 transition-opacity inline-flex items-center gap-2" style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Wild Kenya</Link></li>
                            <li><Link href="/eastern-africa/tanzania" className="text-[#EFE7DC] opacity-80 hover:opacity-100 transition-opacity inline-flex items-center gap-2" style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Discover Tanzania</Link></li>
                            <li><Link href="/southern-africa/south-africa" className="text-[#EFE7DC] opacity-80 hover:opacity-100 transition-opacity inline-flex items-center gap-2" style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Inspiring South Africa</Link></li>
                            <li><Link href="/northern-africa/egypt" className="text-[#EFE7DC] opacity-80 hover:opacity-100 transition-opacity inline-flex items-center gap-2" style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Egypt</Link></li>
                            <li><Link href="/african-island/mauritius" className="text-[#EFE7DC] opacity-80 hover:opacity-100 transition-opacity inline-flex items-center gap-2" style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Alluring Mauritius</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div>
                        <h4 className="mb-6 text-[#FAF7F2] font-semibold text-lg" style={{ fontFamily: 'var(--font-inter)' }}>
                            Contact Info
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-[#EFE7DC] opacity-80" style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>
                                <MapPin size={18} className="shrink-0 mt-0.5" />
                                <span>130, Krishnanagar Road, Barasat, Kolkata-700126, India</span>
                            </li>
                            <li className="flex items-start gap-3 text-[#EFE7DC] opacity-80" style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>
                                <MapPin size={18} className="shrink-0 mt-0.5" />
                                <span>Kenyatta Road, Pavilion Building, Nairobi, Kenya</span>
                            </li>
                            <li className="flex items-center gap-3 text-[#EFE7DC] opacity-80" style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>
                                <Mail size={18} className="shrink-0" />
                                <a href="mailto:info@homeawaytoursntreks.in" className="hover:text-[#FAF7F2] transition-colors">info@homeawaytoursntreks.in</a>
                            </li>
                            <li className="flex items-start gap-3 text-[#EFE7DC] opacity-80" style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>
                                <Phone size={18} className="shrink-0 mt-0.5" />
                                <div className="flex flex-col">
                                    <a href="tel:+918617283351" className="hover:text-[#FAF7F2] transition-colors">+91-86172 83351</a>
                                    <a href="tel:+919734012080" className="hover:text-[#FAF7F2] transition-colors">+91-97340 12080</a>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-[#3B3B3B] flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-[#EFE7DC] opacity-60 text-center md:text-left" style={{ fontSize: '13px', fontFamily: 'var(--font-inter)' }}>
                        © {new Date().getFullYear()} Homeaway Tours n Treks. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link href="#" className="text-[#EFE7DC] opacity-60 hover:opacity-100 transition-colors text-xs font-inter">Privacy Policy</Link>
                        <Link href="#" className="text-[#EFE7DC] opacity-60 hover:opacity-100 transition-colors text-xs font-inter">Terms & Conditions</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
