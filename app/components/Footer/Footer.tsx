"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FaInstagram, FaBehance, FaFacebook } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const collections = ["Weddings", "Pregnancy", "Last Bell", "Portraits"];

const socials = [
  {
    label: "Instagram",
    icon: FaInstagram,
    href: "https://www.instagram.com/tatia_zhozhadze_photograph/",
  },
  {
    label: "Facebook",
    icon: FaFacebook,
    href: "https://www.facebook.com/profile.php?id=61564135287614&mibextid=wwXIfr&rdid=Wo95wPPcvyWzxacO&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1FqvNap6i2%2F%3Fmibextid%3DwwXIfr#",
  },
];

const Footer = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".footer-line", {
        yPercent: 110,
        duration: 1.2,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 70%",
        },
      });
    },
    { scope: container },
  );

  return (
    <footer
      id="footer"
      ref={container}
      className="w-full bg-[#1F1C18] px-6 pb-8 pt-24 text-[#E8E4DC] md:px-12 md:pt-32 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 md:mb-28">
          <h2 className="font-serif text-6xl italic leading-[0.95] tracking-tight md:text-8xl lg:text-9xl">
            <span className="block overflow-hidden pb-2">
              <span className="footer-line block">Let&apos;s tell</span>
            </span>
            <span className="block overflow-hidden pb-2 md:pl-[12%]">
              <span className="footer-line block">your story.</span>
            </span>
          </h2>

          <a
            href="mailto:hello@yourname.com"
            className="mt-10 inline-block border-b border-[#E8E4DC]/40 pb-1 text-lg transition-colors hover:border-[#E8E4DC] md:text-2xl"
          >
            hello@yourname.com
          </a>
        </div>

        <div className="grid grid-cols-2 gap-10 border-t border-[#E8E4DC]/20 pt-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <p className="font-serif text-2xl italic">Tatia Zhozhadze</p>
            <p className="mt-3 max-w-[220px] text-sm leading-6 text-[#E8E4DC]/60">
              Photography for the moments that only happen once.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-[10px] uppercase tracking-[0.3em] text-[#E8E4DC]/50">
              Collections
            </h3>
            <ul className="space-y-2 text-sm">
              {collections.map((item) => (
                <li key={item}>
                  <a href="#" className="transition-opacity hover:opacity-60">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[10px] uppercase tracking-[0.3em] text-[#E8E4DC]/50">
              Follow
            </h3>

            <ul className="space-y-3 text-sm">
              {socials.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex w-fit items-center gap-3 transition-colors hover:text-[#C5A987]"
                    >
                      <Icon className="transition-transform duration-300 group-hover:-translate-y-1" />
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h3 className="mb-4 text-[10px] uppercase tracking-[0.3em] text-[#E8E4DC]/50">
              Studio
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Batumi, Adjaria</li>
              <li>
                <a
                  href="tel:+000000000000"
                  className="transition-opacity hover:opacity-60"
                >
                  +995 555 65 42 25
                </a>
              </li>
              <li>Available worldwide</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-4 text-xs text-[#E8E4DC]/50 md:mt-24 md:flex-row md:items-center">
          <span>© 2026 Tatia Zhozhadze. All rights reserved.</span>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="transition-colors hover:text-[#E8E4DC]"
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
