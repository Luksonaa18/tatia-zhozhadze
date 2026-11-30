"use client";

import { useRef } from "react";
import Image from "next/image";
import main from "@/public/images.png";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const AboutPage = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".about-image", {
        clipPath: "inset(100% 0 0 0)",
        scale: 1.05,
        duration: 1.1,
      });

      // Small decorative elements
      tl.from(
        ".about-label",
        {
          opacity: 0,
          y: 15,
          duration: 0.5,
        },
        "-=0.7",
      );

      // Heading
      tl.from(
        ".about-title span",
        {
          opacity: 0,
          y: 45,
          stagger: 0.12,
          duration: 0.7,
        },
        "-=0.4",
      );

      // Description and CTA
      tl.from(
        ".about-text",
        {
          opacity: 0,
          y: 20,
          stagger: 0.12,
          duration: 0.55,
        },
        "-=0.35",
      );

      tl.from(
        ".about-number",
        {
          opacity: 0,
          scale: 0.8,
          duration: 0.7,
        },
        "-=0.5",
      );
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      className="relative overflow-hidden  px-6 py-24 text-[#24211D] md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="about-label mb-12 flex items-center justify-between">
          <span className="text-[15px] uppercase tracking-[0.35em] text-[#898174]">
            About Me
          </span>
        </div>

        <div className="grid items-center gap-14 md:grid-cols-2 md:gap-24">
          <div className="relative">
            <div className="about-image relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={main}
                alt="Photographer portrait"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 50vw"
                className="object-cover"
              />
            </div>

            <span className="about-number absolute -bottom-8 -right-2 font-serif text-7xl italic text-[#C9C1B4] md:-right-10 md:text-9xl">
              01
            </span>
          </div>

          <div className="flex flex-col">
            <span className="about-text mb-6 font-serif text-lg italic text-[#898174]">
              A little introduction
            </span>

            <h1 className="about-title font-serif text-6xl italic leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
              <span className="block">Behind</span>
              <span className="block">the lens,</span>
              <span className="font-signature relative -mt-2 ml-16 block whitespace-nowrap text-[90px] font-normal not-italic leading-none md:-mt-8 md:ml-28 md:text-[120px] lg:text-[145px]">
                a story.
              </span>
            </h1>

            <div className="about-text mt-10 h-px w-16 bg-[#24211D]" />

            <p className="about-text mt-8 max-w-lg text-sm leading-8 text-[#777064] md:text-base">
              I love capturing the moments others might not even notice. I
              believe the smallest details often tell the biggest stories.
              Through my lens, I tell stories that might otherwise go unnoticed.
            </p>

            <div className="about-text mt-12 flex items-center gap-4">
              <span className="h-px w-12 bg-[#24211D]" />
              <span className="text-[9px] uppercase tracking-[0.3em]">
                Lets create memories
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
