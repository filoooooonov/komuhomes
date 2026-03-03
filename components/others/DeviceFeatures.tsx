"use client";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";
import { useRef } from "react";
import { isMobile } from "react-device-detect";
import Image from "next/image";
import deviceImg from "@/public/device_metrics.png";
import gridImg from "@/public/vitalsigns_herogrid.png";

export default function DeviceFeatures() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"], // adjust scroll trigger area
  });

  const maxRadius = isMobile ? 160 : 250;

  const features: string[] = [
    "Heart Rate",
    "Oxygen Saturation",
    "Blood Pressure",
    "ECG",
    "Temperature",
    "Respiratory Rate",
    "Lung and Heart Sounds",
  ];

  const scrollHeight = isMobile ? "h-[100vh]" : "h-[180vh]";

  return (
    <div
      ref={ref}
      className={`relative ${scrollHeight} mt-[250px] md:pb-20 z-20 max-w-[100vw]`}
    >
      <motion.div
        className="sticky top-1/2 -translate-y-1/2"
        initial="hidden"
        whileInView="visible"
        transition={{ ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {/* expanding circles */}
        <motion.div
          className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-background_dark w-[250vw] lg:w-full"
          style={{
            aspectRatio: "1",
            borderRadius: useTransform(scrollYProgress, [0.2, 0.5], [2000, 0]),

            scale: useTransform(scrollYProgress, [0.2, 0.4], [0, 1]),
            opacity: useTransform(scrollYProgress, [0.2, 0.8], [0.5, 1]),
          }}
        />
        <motion.div
          className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-background_dark w-[250vw] lg:w-full"
          style={{
            aspectRatio: "1",
            borderRadius: useTransform(scrollYProgress, [0.2, 0.35], [2000, 0]),
            scale: useTransform(scrollYProgress, [0.2, 0.3], [0, 1]),
            opacity: useTransform(scrollYProgress, [0.1, 0.7], [0, 1]),
          }}
        />
        <motion.div
          initial={{ y: "50vh" }}
          animate={{ y: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="relative z-20 w-full max-w-2xl mx-auto"
        >
          {/* Central Device */}
          <motion.div className="relative grid place-items-center min-h-[400px] max-w-[100vw] mx-auto">
            {/* Device image in the center */}

            <Image
              src={deviceImg}
              alt="Device image"
              className="w-[150px] lg:w-[250px] h-auto z-10 col-start-1 row-start-1"
            />
            {/* Features */}
            {features.map((text, i) => {
              const angle = (i / features.length) * 2 * Math.PI;

              // stagger: each feature starts moving later
              const start = i * 0.02; // delay start
              const end = start + 0.4; // duration for each
              const progress = useTransform(
                scrollYProgress,
                [start, end],
                [0, 1]
              );

              // radius grows from 0 to maxRadius for this feature
              const radius: MotionValue<number> = useTransform(
                progress,
                (p) => p * maxRadius
              );

              const x = useTransform(radius, (r) => r * Math.cos(angle));
              const y = useTransform(radius, (r) => r * Math.sin(angle));

              return (
                <motion.div
                  key={i}
                  className="absolute bg-neutral-200 md:bg-neutral-500/40 text-neutral-600 md:text-neutral-200 px-4 py-2 rounded-full text-xs md:text-sm"
                  style={{
                    x,
                    y,
                    opacity: progress,
                    scale: progress,
                  }}
                >
                  {text}
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
