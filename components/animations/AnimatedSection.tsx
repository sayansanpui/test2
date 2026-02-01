'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface AnimatedSectionProps {
    children: ReactNode;
    direction?: 'left' | 'right' | 'bottom';
    delay?: number;
    className?: string;
}

export function AnimatedSection({ 
    children, 
    direction = 'bottom', 
    delay = 0,
    className = ''
}: AnimatedSectionProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const variants = {
        left: {
            hidden: { opacity: 0, x: -30 },
            visible: { opacity: 1, x: 0 }
        },
        right: {
            hidden: { opacity: 0, x: 30 },
            visible: { opacity: 1, x: 0 }
        },
        bottom: {
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 }
        }
    };

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={variants[direction]}
            transition={{
                duration: 0.8,
                delay: delay,
                ease: [0.25, 0.46, 0.45, 0.94] // easeOutQuart
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
