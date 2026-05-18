"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FEATURES } from "@/src/constants/features";
import BackgroundGlow from "@/src/components/ui/BackgroundGlow";
import GradientText from "@/src/components/ui/GradientText";
import FeatureCard from "@/src/components/cards/FeatureCard";
import { staggerContainer, fadeUp, fadeDown, fadeIn } from "@/src/components/animations/variants";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect after 3 seconds
    const timer = setTimeout(() => {
      router.push("/auth");
    }, 3000);
  
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-white font-sans flex flex-col items-center justify-center">
      {/* Background Gradients */}
      <BackgroundGlow color="indigo" position="top-left" />
      <BackgroundGlow color="purple" position="bottom-right" />

      <main className="relative z-10 max-w-6xl w-full px-6 py-12 flex flex-col items-center text-center">
        {/* Logo/Brand */}
        <motion.div
          variants={fadeDown}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <span className="text-sm uppercase tracking-widest text-indigo-400 font-semibold">Welcome to the Future of Learning</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-5xl md:text-7xl font-bold tracking-tight mb-4"
        >
          <GradientText>EduMitra AI</GradientText>
        </motion.h1>

        {/* One Line Description */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-lg md:text-xl text-zinc-400 max-w-3xl mb-12"
        >
          Ace your GSEB exams with the ultimate AI companion. Generate smart timetables, take mock exams, track your progress, and master your weak topics.
        </motion.p>

        {/* Features Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl mb-12"
        >
          {FEATURES.map((feature) => (
            <FeatureCard
              key={feature.id}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              color={feature.color}
            />
          ))}
        </motion.div>

        {/* Redirect Indicator */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-2 text-zinc-500 text-sm"
        >
          <span>Redirecting to Auth Page in 3 seconds</span>
          <div className="flex gap-1">
            <span className="animate-bounce" style={{ animationDelay: "0s" }}>.</span>
            <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>.</span>
            <span className="animate-bounce" style={{ animationDelay: "0.4s" }}>.</span>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
