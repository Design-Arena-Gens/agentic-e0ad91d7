"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const opacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(smoothProgress, [0, 0.2], [1, 0.8]);
  const heroY = useTransform(smoothProgress, [0, 0.3], [0, -200]);

  const section2Y = useTransform(smoothProgress, [0.2, 0.4], [100, 0]);
  const section2Opacity = useTransform(smoothProgress, [0.2, 0.35], [0, 1]);

  const section3Scale = useTransform(smoothProgress, [0.4, 0.6], [0.8, 1]);
  const section3Opacity = useTransform(smoothProgress, [0.4, 0.55], [0, 1]);

  const section4Y = useTransform(smoothProgress, [0.6, 0.8], [100, 0]);
  const section4Opacity = useTransform(smoothProgress, [0.6, 0.75], [0, 1]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Hero Section */}
      <motion.section
        style={{ y: heroY, opacity, scale }}
        className="h-screen flex items-center justify-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20" />

        <motion.div
          animate={{
            x: mousePosition.x,
            y: mousePosition.y,
          }}
          transition={{ type: "spring", stiffness: 150, damping: 15 }}
          className="relative z-10 text-center px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="glass-morphism rounded-[40px] p-12 md:p-20 max-w-5xl mx-auto"
          >
            <motion.h1
              className="text-6xl md:text-8xl font-bold mb-6 gradient-text"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Liquid Glass
            </motion.h1>
            <motion.p
              className="text-xl md:text-3xl text-gray-300 font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              Experience the future of design
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Floating orbs */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-3xl"
        />
      </motion.section>

      {/* Section 2 */}
      <motion.section
        style={{ y: section2Y, opacity: section2Opacity }}
        className="min-h-screen flex items-center justify-center relative py-20"
      >
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              whileInView={{ x: [-50, 0], opacity: [0, 1] }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-bold mb-6">
                Smooth
                <span className="gradient-text block">Animations</span>
              </h2>
              <p className="text-xl text-gray-400 leading-relaxed">
                Every interaction is crafted with precision. Scroll, hover, and
                click to discover fluid motion that feels natural and responsive.
              </p>
            </motion.div>

            <motion.div
              whileInView={{ scale: [0.8, 1], opacity: [0, 1] }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-morphism rounded-[40px] p-8 aspect-square flex items-center justify-center"
            >
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="w-64 h-64 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 opacity-60 blur-xl"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Section 3 - Feature Cards */}
      <motion.section
        style={{ scale: section3Scale, opacity: section3Opacity }}
        className="min-h-screen flex items-center justify-center py-20"
      >
        <div className="container mx-auto px-4">
          <motion.h2
            whileInView={{ y: [30, 0], opacity: [0, 1] }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold text-center mb-16 gradient-text"
          >
            Premium Features
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[
              {
                title: "Glass Effect",
                description: "Translucent surfaces with depth and dimension",
                gradient: "from-blue-500 to-cyan-500",
              },
              {
                title: "Fluid Motion",
                description: "Animations that respond to every interaction",
                gradient: "from-purple-500 to-pink-500",
              },
              {
                title: "Modern Design",
                description: "Clean, minimalist aesthetic that stands out",
                gradient: "from-orange-500 to-red-500",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                whileInView={{
                  y: [50, 0],
                  opacity: [0, 1],
                }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.3 },
                }}
                className="glass-morphism rounded-[30px] p-8 cursor-pointer group"
              >
                <motion.div
                  className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.gradient} mb-6 group-hover:rotate-12 transition-transform duration-300`}
                />
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Section 4 - Final CTA */}
      <motion.section
        style={{ y: section4Y, opacity: section4Opacity }}
        className="min-h-screen flex items-center justify-center relative"
      >
        <div className="container mx-auto px-4 text-center">
          <motion.div
            whileInView={{ scale: [0.9, 1], opacity: [0, 1] }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="glass-morphism rounded-[50px] p-16 md:p-24 max-w-4xl mx-auto relative overflow-hidden"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-[50px]"
            />

            <div className="relative z-10">
              <h2 className="text-5xl md:text-7xl font-bold mb-8 gradient-text">
                Ready to Dive In?
              </h2>
              <p className="text-xl md:text-2xl text-gray-300 mb-12">
                Experience design that flows like liquid
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass-morphism px-12 py-6 rounded-full text-xl font-semibold hover:bg-white/10 transition-colors duration-300"
              >
                Get Started
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="py-12 text-center text-gray-500">
        <p>© 2024 Liquid Glass. Crafted with precision.</p>
      </footer>
    </div>
  );
}
