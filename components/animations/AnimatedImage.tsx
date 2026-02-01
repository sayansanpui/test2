'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface AnimatedImageProps {
    children: ReactNode;
    className?: string;
    delay?: number;
}

export function AnimatedImage({ children, className = '', delay = 0 }: AnimatedImageProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
                duration: 0.8,
                delay: delay,
                ease: [0.25, 0.46, 0.45, 0.94]
            }}
            whileHover={{
                scale: 1.02,
                transition: { duration: 0.4, ease: 'easeOut' }
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
