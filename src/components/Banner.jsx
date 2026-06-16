"use client";

import { Button, Chip } from "@heroui/react";
import { Magnifier, MapPin, Briefcase } from "@gravity-ui/icons";
import { motion } from "motion/react";

export default function Banner() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32 px-4">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 -bottom-62.5 h-125 w-175 -translate-x-1/2 rounded-full bg-blue-600/30 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-default-200 bg-background/70 px-5 py-2 backdrop-blur-xl shadow-lg">
            <Briefcase className="h-5 w-5 text-orange-500" />
            <span className="font-bold text-foreground">50,000+</span>

            <span className="text-xs sm:text-sm uppercase tracking-[0.2em] text-default-500">
              New Jobs This Month
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="mt-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Find Your Dream Job
          </motion.h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-default-500 sm:text-lg">
            HireLoop connects top talent with world-class companies. Browse
            thousands of curated opportunities and land your next role faster.
          </p>
        </div>

        {/* Search Box */}
        <div className="mx-auto mt-12 max-w-5xl rounded-3xl border border-default-200 bg-background/80 p-3 backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            {/* Job Input */}

            <div className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-4 transition hover:bg-default-100/40">
              <Magnifier className="h-5 w-5 text-default-500" />

              <input
                type="text"
                placeholder="Job title, skill or company"
                className="w-full bg-transparent text-foreground placeholder:text-default-500 outline-none"
              />
            </div>

            {/* Divider */}

            <div className="hidden h-10 w-px bg-default-200 lg:block" />

            {/* Location */}

            <div className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-4 transition hover:bg-default-100/40">
              <MapPin className="h-5 w-5 text-default-500" />

              <input
                type="text"
                placeholder="Location or Remote"
                className="w-full bg-transparent text-foreground placeholder:text-default-500 outline-none"
              />
            </div>

            {/* Search Button */}

            <Button
              radius="lg"
              className="h-14 min-w-[56px] bg-violet-600 px-6 text-white hover:bg-violet-500"
            >
              <Magnifier className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Trending */}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <span className="text-default-500">Trending Positions</span>

          <Chip variant="bordered">Product Designer</Chip>

          <Chip variant="bordered">AI Engineer</Chip>

          <Chip variant="bordered">DevOps Engineer</Chip>

          <Chip variant="bordered">Frontend Developer</Chip>
        </div>
      </div>
    </section>
  );
}
