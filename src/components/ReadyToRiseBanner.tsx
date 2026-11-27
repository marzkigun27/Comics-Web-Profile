import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

export const ReadyToRiseBanner: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['22%', '-32%']);

  return (
    <div ref={ref} className="w-full overflow-hidden py-6 lg:py-16 select-none">
      <Link to="/join-us" className="block group">
        <motion.div
          style={{ x }}
          className="whitespace-nowrap text-[16vw] lg:text-[12.5vw] font-primary font-medium tracking-tight leading-[0.95] text-grey-900 will-change-transform transition-colors duration-500 group-hover:text-grey-900/80"
        >
          Siap Membangun di COMICS LAB?
        </motion.div>
      </Link>
    </div>
  );
};
