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

const SLIDES = photos.length + 1;

const PhotoType = () => {
  const container = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.to(track.current, {
        xPercent: -100 * ((SLIDES - 1) / SLIDES),
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });
    },
    { scope: container },
  );

  return (
    <>
      <section
        ref={container}
        className="relative bg-[#E8E4DC] text-[#24211D]"
        style={{ height: `${SLIDES * 100}vh` }}
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <div
            ref={track}
            className="flex h-full"
            style={{ width: `${SLIDES * 100}vw` }}
          >
            <div className="relative flex h-full w-screen shrink-0 flex-col items-center justify-center px-6">
              <span className="absolute left-6 top-8 text-[9px] uppercase tracking-[0.3em] md:left-12 md:top-12">
                Photography / Collections
              </span>

              <span className="mb-6 font-serif text-sm italic text-[#8D8579]">
                Every moment matters
              </span>

              <h1 className="text-center font-serif text-5xl italic leading-tight tracking-tight md:text-8xl">
                Everything
                <br />
                you need.
              </h1>

              <p className="mt-8 max-w-xs text-center text-xs leading-6 text-[#888174] md:text-sm">
                From the most important milestones to the little moments that
                make life beautiful.
              </p>

              <div className="absolute bottom-10 flex items-center gap-3">
                <span className="h-px w-10 bg-[#24211D]" />
                <span className="text-[9px] uppercase tracking-[0.3em]">
                  Scroll to explore
                </span>
                <span className="h-px w-10 bg-[#24211D]" />
              </div>
            </div>

            {photos.map((photo) => (
              <div
                key={photo.number}
                className="relative flex h-full w-screen shrink-0 items-center justify-center px-6 py-20 md:px-20"
              >
                <div className="grid w-full max-w-7xl grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-20">
                  <div className="order-2 flex flex-col md:order-1">
                    <span className="mb-6 text-[9px] uppercase tracking-[0.35em] text-[#898174]">
                      Collection / {photo.number}
                    </span>

                    <span className="mb-4 font-serif text-lg italic text-[#898174]">
                      {photo.category}
                    </span>

                    <h2 className="font-serif text-6xl italic tracking-tight md:text-8xl lg:text-9xl">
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

                  <div className="order-1 flex justify-center md:order-2">
                    <div className="relative aspect-4/5 w-full max-w-55 overflow-hidden sm:max-w-[320px] md:max-w-[460px]">
                      <Image
                        src={photo.image}
                        alt={photo.title}
                        fill
                        priority={photo.number === "01"}
                        sizes="(max-width: 768px) 80vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <span className="absolute bottom-8 right-8 text-[10px] tracking-[0.3em] text-[#898174] md:bottom-12 md:right-12">
                  {photo.number} / 04
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PhotoType;
