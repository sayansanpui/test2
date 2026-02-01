import React from 'react';

interface BlogCardProps {
    image: string;
    category: string;
    title: string;
    date: string;
    author: string;
}

export function BlogCard({ image, category, title, date, author }: BlogCardProps) {
    return (
        <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-sm mb-4">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-[280px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>

            <div className="space-y-3">
                <p className="text-[#6F7F63] uppercase tracking-wider" style={{ fontSize: '11px', fontFamily: 'var(--font-inter)', fontWeight: 600 }}>
                    {category}
                </p>

                <h3 className="text-[#2B2B2B] group-hover:text-[#6F7F63] transition-colors" style={{ fontSize: '20px', fontFamily: 'var(--font-playfair-display)', fontWeight: 500 }}>
                    {title}
                </h3>

                <div className="flex items-center gap-3 text-[#6B6B6B]" style={{ fontSize: '13px', fontFamily: 'var(--font-inter)' }}>
                    <span>{date}</span>
                    <span>·</span>
                    <span>by {author}</span>
                </div>
            </div>
        </div>
    );
}
