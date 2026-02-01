import React from 'react';
import Link from 'next/link';

interface ExperienceCardProps {
    image: string;
    category: string;
    title: string;
    description: string;
    href?: string;
}

export function ExperienceCard({ image, category, title, description, href }: ExperienceCardProps) {
    const cardContent = (
        <>
            <div className="overflow-hidden rounded-sm mb-4 p-4">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-[320px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>

            <div className="space-y-2 p-2 pl-4">
                <p className="text-[#6F7F63] uppercase tracking-wider" style={{ fontSize: '12px', fontFamily: 'var(--font-inter)', fontWeight: 500 }}>
                    {category}
                </p>

                <h3 className="text-[#2B2B2B]" style={{ fontSize: '22px', fontFamily: 'var(--font-playfair-display)', fontWeight: 500 }}>
                    {title}
                </h3>

                <p className="text-[#6B6B6B] leading-relaxed" style={{ fontSize: '15px', fontFamily: 'var(--font-inter)' }}>
                    {description}
                </p>
            </div>
        </>
    );

    const containerClasses = "group cursor-pointer transition-all duration-300 hover:shadow-xl block h-full";

    if (href) {
        return (
            <Link href={href} className={containerClasses}>
                {cardContent}
            </Link>
        );
    }

    return (
        <div className={containerClasses}>
            {cardContent}
        </div>
    );
}
