"use client";

import image from "@/public/images.jpeg";
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ContentPage = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      tl.from(".hero-label", {
        y: 20,
        opacity: 0,
        duration: 0.8,
      })
        .from(
          ".hero-title",
          {
            yPercent: 110,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
          },
          "-=0.3",
        )
        .from(
          ".hero-description",
          {
            y: 30,
            opacity: 0,
            duration: 0.9,
          },
          "-=0.6",
        )
        .from(
          ".hero-image",
          {
            clipPath: "inset(100% 0 0 0)",
            duration: 1.5,
            stagger: 0.25,
          },
          "-=0.5",
        );

      gsap.utils.toArray<HTMLElement>(".parallax-image").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      gsap.from(".featured-heading", {
        y: 80,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: ".featured-section",
          start: "top 75%",
        },
      });

      gsap.from(".story-card", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stories-grid",
          start: "top 80%",
        },
      });
    },
    { scope: container },
  );

  return (
    <main ref={container} className="overflow-hidden text-[#24211D]">
      <section className="px-5 pt-5 pb-24 md:px-10 md:pt-40 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="hero-label mb-12 flex justify-between text-[10px] uppercase tracking-[0.3em] md:text-xs">
            <span>Behind the lens</span>
            <span>Est. 2026 — Batumi</span>
          </div>

          <div className="mb-20">
            <div className="overflow-hidden">
              <h1 className="hero-title text-[clamp(4rem,13vw,11rem)] font-light leading-[0.8] tracking-[-0.08em]">
                Stories
              </h1>
            </div>

            <div className="overflow-hidden">
              <h1 className="hero-title ml-[12%] text-[clamp(4rem,13vw,11rem)] font-serif italic font-normal leading-[0.95] tracking-[-0.07em]">
                through light.
              </h1>
            </div>

            <div className="hero-description mt-12 flex flex-col gap-6 md:ml-auto md:max-w-sm">
              <p className="text-sm leading-7 text-[#777064] md:text-base">
                Every photograph holds a moment that will never happen again. I
                capture the beauty of those moments, turning them into timeless
                visual stories.
              </p>

              <span className="text-[10px] uppercase tracking-[0.25em]">
                Photography · Art · Emotion
              </span>
            </div>
          </div>

          <div className="grid grid-cols-12 items-start gap-4 md:gap-10">
            <div className="col-span-9 md:col-span-7">
              <div className="hero-image relative aspect-[4/5] overflow-hidden">
                <Image
                  src={image}
                  alt="Photography portfolio"
                  fill
                  priority
                  sizes="(max-width: 768px) 75vw, 60vw"
                  className="parallax-image scale-110 object-cover"
                />
              </div>

              <div className="mt-4 flex justify-between text-[9px] uppercase tracking-[0.2em] text-[#777064]">
                <span>01 — The perspective</span>
                <span>2026</span>
              </div>
            </div>

            <div className="col-span-3 mt-24 md:col-span-4 md:mt-44">
              <div className="hero-image relative aspect-[3/4] overflow-hidden">
                <Image
                  src={image}
                  alt="Photography details"
                  fill
                  sizes="(max-width: 768px) 25vw, 35vw"
                  className="parallax-image scale-110 object-cover"
                />
              </div>

              <p className="mt-4 text-[9px] uppercase tracking-[0.2em] text-[#777064]">
                02 — The details
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-section bg-black px-5 py-28 text-[#F3EFE7] md:px-10 md:py-40 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <span className="mb-6 block text-[10px] uppercase tracking-[0.3em] text-[#A49B8D]">
                A collection of moments / 2024—2026
              </span>

              <h2 className="featured-heading text-5xl font-light tracking-[-0.06em] md:text-8xl">
                Featured
                <span className="font-serif italic"> stories.</span>
              </h2>
            </div>

            <p className="max-w-xs text-sm leading-7 text-[#A49B8D]">
              A selection of moments, places and people captured through my
              perspective.
            </p>
          </div>

          <div className="stories-grid grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
            <article className="story-card group">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={image}
                  alt="Portrait photography"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-2xl italic">Human Nature</h3>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-[#A49B8D]">
                    Portraits / 2026
                  </p>
                </div>
                <span className="text-sm text-[#A49B8D]">01</span>
              </div>
            </article>

            <article className="story-card group md:mt-24">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={image}
                  alt="Architecture photography"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-2xl italic">Quiet Spaces</h3>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-[#A49B8D]">
                    Architecture / 2025
                  </p>
                </div>
                <span className="text-sm text-[#A49B8D]">02</span>
              </div>
            </article>

            {/* STORY 03 */}
            <article className="story-card group">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={image}
                  alt="Lifestyle photography"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-2xl italic">Golden Hours</h3>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-[#A49B8D]">
                    Lifestyle / 2026
                  </p>
                </div>
                <span className="text-sm text-[#A49B8D]">03</span>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContentPage;
