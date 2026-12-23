"use client";

import LetterCarousel from "@/components/letter-carousel";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="pt-24 md:pt-28 pb-8">
        <LetterCarousel />
      </section>

      <section className="py-8 md:py-12 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <div className="mb-5 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#00418d]">
              Discover SkillKwiz
            </h2>
            <p className="mt-2 text-gray-600">
              See how SkillKwiz helps authenticate skills and simplify hiring.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-slate-100 shadow-lg">
            <video
              className="block w-full aspect-video object-cover"
              controls
              playsInline
              preload="metadata"
              poster="/images/homepage/banner-video-poster.jpg"
              aria-label="SkillKwiz introduction video"
            >
              <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      <div className="bg-white">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
