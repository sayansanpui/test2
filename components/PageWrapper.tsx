import React from 'react';
import { ReviewsSection } from './ReviewsSection';
import { Footer } from './Footer';

export function PageWrapper({ children }: { children: React.ReactNode }) {
    return (
        <>
            {children}
            <ReviewsSection />
            <Footer />
        </>
    );
}
