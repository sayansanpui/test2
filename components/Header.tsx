'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function Header() {
    const [isScrolled, setIsScrolled] = React.useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
    const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;
    const isSectionActive = (prefix: string) => pathname.startsWith(prefix);

    const toggleDropdown = (name: string) => {
        setActiveDropdown(activeDropdown === name ? null : name);
    };

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#2B2B2B] shadow-md py-4' : 'bg-transparent py-6'}`}>
            <div className="max-w-[1400px] mx-auto px-8 flex items-center justify-between">
                <div className="logo">
                    <Link href="/">
                        <Image
                            src="/home_away_logo_white.png"
                            alt="Homeaway Tours n Treks"
                            width={180}
                            height={50}
                            className="cursor-pointer object-contain"
                            priority
                        />
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    {/* Mobile Menu Button */}
                    <button
                        className="xl:hidden text-[#FAF7F2]"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    <nav className="hidden xl:flex items-center gap-6">
                        <Link href="/" className={`text-[#FAF7F2] hover:text-[#EFE7DC] transition-colors text-sm font-inter font-normal ${isActive('/') ? 'border-b-2 border-[#FAF7F2]' : ''}`}>
                            Home
                        </Link>
                        <Link href="/about-us" className={`text-[#FAF7F2] hover:text-[#EFE7DC] transition-colors text-sm font-inter font-normal ${isActive('/about-us') ? 'border-b-2 border-[#FAF7F2]' : ''}`}>
                            About Us
                        </Link>

                        {/* Eastern Africa Dropdown */}
                        <div className="relative group">
                            <button className={`text-[#FAF7F2] hover:text-[#EFE7DC] transition-colors flex items-center gap-1 cursor-pointer ${isSectionActive('/eastern-africa') ? 'border-b-2 border-[#FAF7F2]' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)', fontWeight: 400 }}>
                                Eastern Africa Travel
                            </button>
                            <div className="absolute top-full left-0 w-56 bg-[#FAF7F2] shadow-lg rounded-sm py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                                <Link href="/eastern-africa/kenya" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/eastern-africa/kenya') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Wild Kenya</Link>
                                <Link href="/eastern-africa/tanzania" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/eastern-africa/tanzania') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Discover Tanzania</Link>
                                <Link href="/eastern-africa/uganda-rwanda" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/eastern-africa/uganda-rwanda') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Awesome Uganda & Rwanda</Link>
                                {/* <Link href="/eastern-africa/rwanda" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/eastern-africa/rwanda') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Rwanda</Link> */}
                            </div>
                        </div>

                        {/* Southern Africa Dropdown */}
                        <div className="relative group">
                            <button className={`text-[#FAF7F2] hover:text-[#EFE7DC] transition-colors flex items-center gap-1 cursor-pointer ${isSectionActive('/southern-africa') ? 'border-b-2 border-[#FAF7F2]' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)', fontWeight: 400 }}>
                                Inspiring Southern Africa
                            </button>
                            <div className="absolute top-full left-0 w-64 bg-[#FAF7F2] shadow-lg rounded-sm py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                                <Link href="/southern-africa/south-africa" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/southern-africa/south-africa') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Inspiring South Africa</Link>
                                <Link href="/southern-africa/zambia" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/southern-africa/zambia') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Unforgettable Zambia</Link>
                                {/* <Link href="/southern-africa/zimbabwe" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/southern-africa/zimbabwe') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Explore Zimbabwe</Link> */}
                                <Link href="/southern-africa/botswana" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/southern-africa/botswana') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Botswana Wonder</Link>
                                <Link href="/southern-africa/namibia" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/southern-africa/namibia') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Namibia Safaris</Link>
                                {/* <Link href="/southern-africa/madagascar" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/southern-africa/madagascar') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Madagaskar</Link> */}
                            </div>
                        </div>

                        {/* African Island Dropdown  */}
                        <div className="relative group">
                            <button className={`text-[#FAF7F2] hover:text-[#EFE7DC] transition-colors flex items-center gap-1 cursor-pointer ${isSectionActive('/african-island') ? 'border-b-2 border-[#FAF7F2]' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)', fontWeight: 400 }}>
                                African Island Tour
                            </button>
                            <div className="absolute top-full left-0 w-48 bg-[#FAF7F2] shadow-lg rounded-sm py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                                <Link href="/african-island/mauritius" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/african-island/mauritius') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Alluring Mauritius</Link>
                                <Link href="/african-island/seychelles" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/african-island/seychelles') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Exotic Seychelles</Link>
                            </div>
                        </div>

                        {/* Northern Africa Dropdown */}
                        <div className="relative group">
                            <button className={`text-[#FAF7F2] hover:text-[#EFE7DC] transition-colors flex items-center gap-1 cursor-pointer ${isSectionActive('/northern-africa') ? 'border-b-2 border-[#FAF7F2]' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)', fontWeight: 400 }}>
                                Northern African Adventure
                            </button>
                            <div className="absolute top-full left-0 w-48 bg-[#FAF7F2] shadow-lg rounded-sm py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                                <Link href="/northern-africa/egypt" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/northern-africa/egypt') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Egypt</Link>
                                {/* <Link href="/northern-africa/morocco" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/northern-africa/morocco') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Morocco</Link> */}
                            </div>
                        </div>

                        <Link href="/mice-and-corporate" className={`text-[#FAF7F2] hover:text-[#EFE7DC] transition-colors ${isActive('/mice-and-corporate') ? 'border-b-2 border-[#FAF7F2]' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)', fontWeight: 400 }}>
                            Mice & Corporate
                        </Link>

                        {/* Gallery Dropdown */}
                        <div className="relative group">
                            <button className={`text-[#FAF7F2] hover:text-[#EFE7DC] transition-colors flex items-center gap-1 cursor-pointer ${isSectionActive('/gallery') ? 'border-b-2 border-[#FAF7F2]' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)', fontWeight: 400 }}>
                                Gallery
                            </button>
                            <div className="absolute top-full left-0 w-48 bg-[#FAF7F2] shadow-lg rounded-sm py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                                <Link href="/gallery/images" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/gallery/images') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Images</Link>
                                <Link href="/gallery/videos" className={`block px-4 py-2 text-[#2B2B2B] hover:bg-[#EFE7DC] transition-colors ${isActive('/gallery/videos') ? 'bg-[#EFE7DC] font-medium' : ''}`} style={{ fontSize: '14px', fontFamily: 'var(--font-inter)' }}>Videos</Link>
                            </div>
                        </div>

                        <Link href="/contact-us" className={`text-[#FAF7F2] hover:text-[#EFE7DC] transition-colors text-sm font-inter font-normal ${isActive('/contact-us') ? 'border-b-2 border-[#FAF7F2]' : ''}`}>
                            Contact Us
                        </Link>
                    </nav>
                </div>

                {/* Mobile Menu Overlay */}
                <div className={`fixed inset-0 bg-[#2B2B2B] z-40 transition-transform duration-300 xl:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} pt-14 px-8 overflow-y-auto`}>
                    <div className="flex flex-col gap-6">
                        <div className="flex justify-end w-full">
                            <button
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-[#FAF7F2] hover:text-[#EFE7DC] transition-colors"
                            >
                                <X size={30} />
                            </button>
                        </div>
                        <Link href="/" className={`text-[#FAF7F2] text-lg font-inter ${isActive('/') ? 'font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                        <Link href="/about-us" className={`text-[#FAF7F2] text-lg font-inter ${isActive('/about-us') ? 'font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>

                        {/* Mobile Dropdowns */}
                        <div className="space-y-4">
                            <button onClick={() => toggleDropdown('eastern')} className={`flex items-center justify-between w-full text-[#FAF7F2] text-lg font-inter ${isSectionActive('/eastern-africa') ? 'font-semibold underline' : ''}`}>
                                Eastern Africa Travel <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'eastern' ? 'rotate-180' : ''}`} />
                            </button>
                            {activeDropdown === 'eastern' && (
                                <div className="pl-4 flex flex-col gap-3">
                                    <Link href="/eastern-africa/kenya" className={`text-[#EFE7DC] text-base ${isActive('/eastern-africa/kenya') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Wild Kenya</Link>
                                    <Link href="/eastern-africa/tanzania" className={`text-[#EFE7DC] text-base ${isActive('/eastern-africa/tanzania') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Discover Tanzania</Link>
                                    <Link href="/eastern-africa/uganda-rwanda" className={`text-[#EFE7DC] text-base ${isActive('/eastern-africa/uganda') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Awesome Uganda & Rwanda</Link>
                                    {/* <Link href="/eastern-africa/rwanda" className={`text-[#EFE7DC] text-base ${isActive('/eastern-africa/rwanda') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Rwanda</Link> */}
                                </div>
                            )}

                            <button onClick={() => toggleDropdown('southern')} className={`flex items-center justify-between w-full text-[#FAF7F2] text-lg font-inter ${isSectionActive('/southern-africa') ? 'font-semibold underline' : ''}`}>
                                Inspiring Southern Africa <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'southern' ? 'rotate-180' : ''}`} />
                            </button>
                            {activeDropdown === 'southern' && (
                                <div className="pl-4 flex flex-col gap-3">
                                    <Link href="/southern-africa/south-africa" className={`text-[#EFE7DC] text-base ${isActive('/southern-africa/south-africa') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Inspiring South Africa</Link>
                                    <Link href="/southern-africa/zambia" className={`text-[#EFE7DC] text-base ${isActive('/southern-africa/zambia') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Unforgettable Zambia</Link>
                                    {/* <Link href="/southern-africa/zimbabwe" className={`text-[#EFE7DC] text-base ${isActive('/southern-africa/zimbabwe') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Explore Zimbabwe</Link> */}
                                    <Link href="/southern-africa/botswana" className={`text-[#EFE7DC] text-base ${isActive('/southern-africa/botswana') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Botswana Wonder</Link>
                                    <Link href="/southern-africa/namibia" className={`text-[#EFE7DC] text-base ${isActive('/southern-africa/namibia') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Namibia Safaris</Link>
                                    {/* <Link href="/southern-africa/madagascar" className={`text-[#EFE7DC] text-base ${isActive('/southern-africa/madagascar') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Madagaskar</Link> */}
                                </div>
                            )}

                            <button onClick={() => toggleDropdown('island')} className={`flex items-center justify-between w-full text-[#FAF7F2] text-lg font-inter ${isSectionActive('/african-island') ? 'font-semibold underline' : ''}`}>
                                African Island Tour <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'island' ? 'rotate-180' : ''}`} />
                            </button>
                            {activeDropdown === 'island' && (
                                <div className="pl-4 flex flex-col gap-3">
                                    <Link href="/african-island/mauritius" className={`text-[#EFE7DC] text-base ${isActive('/african-island/mauritius') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Alluring Mauritius</Link>
                                    <Link href="/african-island/seychelles" className={`text-[#EFE7DC] text-base ${isActive('/african-island/seychelles') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Exotic Seychelles</Link>
                                </div>
                            )}

                            <button onClick={() => toggleDropdown('northern')} className={`flex items-center justify-between w-full text-[#FAF7F2] text-lg font-inter ${isSectionActive('/northern-africa') ? 'font-semibold underline' : ''}`}>
                                Northern African Adventure <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'northern' ? 'rotate-180' : ''}`} />
                            </button>
                            {activeDropdown === 'northern' && (
                                <div className="pl-4 flex flex-col gap-3">
                                    <Link href="/northern-africa/egypt" className={`text-[#EFE7DC] text-base ${isActive('/northern-africa/egypt') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Egypt</Link>
                                    {/* <Link href="/northern-africa/morocco" className={`text-[#EFE7DC] text-base ${isActive('/northern-africa/morocco') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Morocco</Link> */}
                                </div>
                            )}

                            <Link href="/mice-and-corporate" className={`block text-[#FAF7F2] text-lg font-inter ${isActive('/mice-and-corporate') ? 'font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
                                Mice & Corporate
                            </Link>

                            <button onClick={() => toggleDropdown('gallery')} className={`flex items-center justify-between w-full text-[#FAF7F2] text-lg font-inter ${isSectionActive('/gallery') ? 'font-semibold underline' : ''}`}>
                                Gallery <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'gallery' ? 'rotate-180' : ''}`} />
                            </button>
                            {activeDropdown === 'gallery' && (
                                <div className="pl-4 flex flex-col gap-3">
                                    <Link href="/gallery/images" className={`text-[#EFE7DC] text-base ${isActive('/gallery/images') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Images</Link>
                                    <Link href="/gallery/videos" className={`text-[#EFE7DC] text-base ${isActive('/gallery/videos') ? 'text-[#FAF7F2] font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Videos</Link>
                                </div>
                            )}
                        </div>

                        <Link href="/contact-us" className={`text-[#FAF7F2] text-lg font-inter mt-4 ${isActive('/contact-us') ? 'font-semibold underline' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Contact Us</Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
