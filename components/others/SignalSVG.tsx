"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";

interface SignalSVGProps {
  className?: string;
  width?: number;
  height?: number;
}

export default function SignalSVG({
  className,
  width = 2845,
  height = 474,
}: SignalSVGProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true });
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const viewportHeight = window.innerHeight * 0.05;
      const scrolled = window.scrollY >= viewportHeight;
      setIsScrolled(scrolled);
    }

    // Check initial scroll position
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const paths = [
    // Left side path (from public/signal_fullwidth.svg)
    "M1422.17 236.825H823.578C819.031 236.825 814.73 234.763 811.883 231.218L782.668 194.845C776.7 187.415 765.407 187.362 759.368 194.734L699.606 267.703C692.143 276.816 677.569 274.165 673.793 263.007L626.682 123.804C622.435 111.254 605.192 109.97 599.134 121.754L543.909 229.162C541.339 234.161 536.19 237.304 530.569 237.304H519.608C513.846 237.304 508.594 240.604 506.094 245.795L473.147 314.208C466.695 327.604 446.781 324.46 444.77 309.729L406.207 27.2168C403.815 9.69303 378.369 10.0246 376.434 27.6048L331.601 435.004C329.699 452.286 304.841 453.032 301.906 435.895L263.995 214.513C261.779 201.576 245.191 197.523 237.259 207.98L219.953 230.797C217.117 234.536 212.694 236.733 208.002 236.733H180.111C175.318 236.733 170.813 239.024 167.99 242.897L127.726 298.134C121.089 307.239 107.157 306.049 102.16 295.95L76.9894 245.08C74.4597 239.968 69.2493 236.733 63.5452 236.733H-61.4156L-195.69 244.366",
    // Right side path (from public/signal_fullwidth.svg)
    "M1422.13 236.812H2004.02C2008.56 236.812 2012.86 238.871 2015.7 242.41L2044.93 278.735C2050.89 286.153 2062.17 286.207 2068.21 278.846L2127.99 205.972C2135.45 196.871 2150.01 199.522 2153.79 210.67L2200.91 349.66C2205.16 362.201 2222.39 363.484 2228.45 351.712L2283.68 244.467C2286.25 239.473 2291.39 236.335 2297.01 236.335H2307.98C2313.74 236.335 2318.99 233.038 2321.5 227.851L2354.44 159.541C2360.9 146.155 2380.8 149.301 2382.82 164.026L2421.38 446.093C2423.78 463.613 2449.21 463.281 2451.15 445.705L2495.99 38.9441C2497.89 21.6664 2522.74 20.9194 2525.68 38.0515L2563.59 259.085C2565.81 272.014 2582.38 276.068 2590.32 265.622L2607.63 242.831C2610.47 239.097 2614.89 236.904 2619.58 236.904H2647.48C2652.27 236.904 2656.77 234.617 2659.6 230.749L2699.87 175.59C2706.51 166.497 2720.42 167.686 2725.42 177.774L2750.59 228.565C2753.13 233.673 2758.33 236.904 2764.03 236.904H2889L3023.28 229.283",
  ];

  return (
    <div ref={containerRef} className={className}>
      <svg
        width={width}
        height={height}
        viewBox="0 0 2845 474"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <g clipPath="url(#clip0_1050_84)">
          {paths.map((d, idx) => (
            <g key={idx}>
              {/* Static grey background path - always visible */}
              <path
                d={d}
                stroke="#94A3B8"
                strokeWidth={6}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.2}
              />
              {/* Glowing effect */}
              <motion.path
                d={d}
                stroke="#ffa100"
                strokeWidth={12}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, pathOffset: 1 }}
                animate={
                  isInView && !isScrolled
                    ? { pathLength: 1, pathOffset: 0 }
                    : { pathLength: 0, pathOffset: 1 }
                }
                transition={{
                  pathOffset: { duration: 1.8, ease: [0.645, 0.045, 0.355, 1] },
                  pathLength: { duration: 1.8, ease: [0.645, 0.045, 0.355, 1] },
                }}
                filter="url(#glow)"
                opacity={0.4}
              />
              {/* Animated blue path */}
              <motion.path
                d={d}
                stroke="#ffa100"
                strokeWidth={6}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, pathOffset: 1, opacity: 0 }}
                animate={
                  isInView && !isScrolled
                    ? { pathLength: 1, pathOffset: 0, opacity: 1 }
                    : { pathLength: 0, pathOffset: 1, opacity: 0 }
                }
                transition={{
                  pathOffset: { duration: 1.8, ease: [0.645, 0.045, 0.355, 1] },
                  pathLength: { duration: 1.8, ease: [0.645, 0.045, 0.355, 1] },
                }}
              />
            </g>
          ))}
        </g>
        <defs>
          <filter id="glow" x="-20%" y="-20%" width="120%" height="120%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
            <feComposite operator="over" in="SourceGraphic" />
          </filter>
          <clipPath id="clip0_1050_84">
            <rect width="2845" height="474" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
