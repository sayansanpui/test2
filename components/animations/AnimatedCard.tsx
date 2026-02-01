'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AnimatedCardProps {
    children: ReactNode;
    className?: string;
}

export function AnimatedCard({ children, className = '' }: AnimatedCardProps) {
    return (
        <motion.div
            whileHover={{
                scale: 1.03,
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                transition: { duration: 0.3, ease: 'easeOut' }
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
