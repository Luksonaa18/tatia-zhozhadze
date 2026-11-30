"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import placeholder from "@/public/images.jpeg";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const photos = [
  {
    title: "Weddings",
    subtitle: "The beginning of forever",
    number: "01",
    category: "LOVE STORIES",
    image: placeholder,
  },
  {
    title: "Pregnancy",
    subtitle: "A beautiful new chapter",
    number: "02",
    category: "MATERNITY",
    image: placeholder,
  },
  {
    title: "Last Bell",
    subtitle: "Moments worth remembering",
    number: "03",
    category: "GRADUATION",
    image: placeholder,
  },
  {
    title: "Portraits",
    subtitle: "Your story, your identity",
    number: "04",
    category: "PORTRAIT PHOTOGRAPHY",
    image: placeholder,
  },
];

const PhotoType = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Intro animation
      gsap.from(".collection-intro > *", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
      });

      // Collection animations
      gsap.utils
        .toArray<HTMLElement>(".photo-collection")
        .forEach((section) => {
          const image = section.querySelector(".photo-image");
          const content = section.querySelectorAll(".photo-content > *");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              end: "center center",
              toggleActions: "play none none reverse",
            },
          });

          tl.from(image, {
            y: 80,
            scale: 0.9,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
          }).from(
            content,
            {
              y: 35,
              opacity: 0,
              duration: 0.8,
              stagger: 0.12,
              ease: "power3.out",
            },
            "-=0.8",
          );
        });
    },
    { scope: container },
  );

  return (
    <section
      id="gallery"
      ref={container}
      className="relative bg-[#E8E4DC] text-[#24211D] px-6 md:px-12"
    >
      {/* Intro */}
      <div className="collection-intro relative flex min-h-[75vh] flex-col items-center justify-center text-center">
        <span className="absolute left-0 top-10 text-[9px] uppercase tracking-[0.3em]">
          Photography / Collections
        </span>

        <span className="mb-6 font-serif text-sm italic text-[#8D8579]">
          Every moment matters
        </span>

        <h1 className="font-serif text-5xl italic leading-tight tracking-tight md:text-8xl">
          Everything
          <br />
          you need.
        </h1>

        <p className="mt-8 max-w-xs text-xs leading-6 text-[#888174] md:text-sm">
          From the most important milestones to the little moments that make
          life beautiful.
        </p>

        <div className="absolute bottom-10 flex items-center gap-3">
          <span className="h-px w-10 bg-[#24211D]" />
          <span className="text-[9px] uppercase tracking-[0.3em]">
            Scroll to explore
          </span>
          <span className="h-px w-10 bg-[#24211D]" />
        </div>
      </div>

      {/* Collections */}
      <div className="mx-auto max-w-7xl">
        {photos.map((photo, index) => (
          <article
            key={photo.number}
            className={`photo-collection flex min-h-[85vh] flex-col items-center justify-center gap-10 py-20 md:gap-20 ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Image */}
            <div className="w-full md:w-1/2">
              <div className="photo-image relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden">
                <Image
                  src={photo.image}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 90vw, 45vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Content */}
            <div className="photo-content flex w-full flex-col md:w-1/2">
              <span className="mb-6 text-[9px] uppercase tracking-[0.35em] text-[#898174]">
                Collection / {photo.number}
              </span>

              <span className="mb-4 font-serif text-lg italic text-[#898174]">
                {photo.category}
              </span>

              <h2 className="font-serif text-6xl italic tracking-tight md:text-7xl lg:text-8xl">
                {photo.title}
              </h2>

              <p className="mt-6 text-sm text-[#898174] md:text-base">
                {photo.subtitle}
              </p>

              <div className="mt-12 flex items-center gap-4">
                <span className="h-px w-12 bg-[#24211D]" />
                <span className="text-[9px] uppercase tracking-[0.3em]">
                  Explore collection
                </span>
              </div>
            </div>

            <span className="self-end text-[10px] tracking-[0.3em] text-[#898174] md:absolute md:right-12">
              {photo.number} / 04
            </span>
          </article>
        ))}
      </div>
    </section>
  );
};

export default PhotoType;
