"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const slides = [
  {
    title: "Skill Assessment",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    position: "center",
  },
  {
    title: "Quiz Excellence",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    position: "center",
  },
  {
    title: "Learning Journey",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    position: "center",
  },
  {
    title: "Hiring Simplified",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    position: "center",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((index: number) => {
    setCurrentSlide((index + slides.length) % slides.length);
  }, []);

  const next = useCallback(() => {
    setCurrentSlide((index) => (index + 1) % slides.length);
  }, []);

  const previous = useCallback(() => {
    setCurrentSlide((index) => (index - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(next, 5500);
    return () => window.clearInterval(timer);
  }, [next, paused]);

  return (
    <div
      className="max-w-7xl mx-auto px-4 md:px-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative isolate h-[300px] sm:h-[360px] md:h-[440px] overflow-hidden rounded-2xl bg-[#eaf2fa] shadow-lg">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            aria-hidden={index !== currentSlide}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentSlide ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/65 to-transparent" />
            <div className="relative z-10 flex h-full max-w-2xl flex-col justify-center px-8 sm:px-12 md:px-16">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#f73e5d]">
                SkillKwiz
              </p>
              <h1 className="max-w-xl text-3xl font-bold leading-tight text-[#00418d] sm:text-4xl md:text-5xl">
                {slide.title}
              </h1>
              <a
                href="/services"
                className="mt-6 inline-flex w-fit items-center rounded-full bg-[#00418d] px-7 py-3 font-semibold text-white shadow transition hover:bg-[#002f68] focus:outline-none focus:ring-2 focus:ring-[#f73e5d] focus:ring-offset-2"
                tabIndex={index === currentSlide ? 0 : -1}
              >
                Get Started
              </a>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={previous}
          aria-label="Previous banner"
          className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#00418d] shadow-md transition hover:bg-white"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next banner"
          className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#00418d] shadow-md transition hover:bg-white"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        <div className="absolute bottom-5 left-0 right-0 z-20 flex justify-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show slide ${index + 1}: ${slide.title}`}
              aria-current={index === currentSlide}
              className={`h-2.5 rounded-full transition-all ${
                index === currentSlide ? "w-8 bg-[#f73e5d]" : "w-2.5 bg-white/90"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
