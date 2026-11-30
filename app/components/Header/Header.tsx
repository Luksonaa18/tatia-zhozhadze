"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IoMenu, IoClose } from "react-icons/io5";

const menuItems = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#footer" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(()=>{
    document.body.style.overflow = isOpen ? "hidden" : "auto"
    return ()=>{
        document.body.style.overflow = "auto"
    }
  },[isOpen])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.25 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <>
      <header className="z-40 h-16 w-full">
        <nav className="flex items-center justify-between p-4 md:px-10 lg:px-20">
          <Link href="/" aria-label="Home">
            <h1 className="font-serif text-xl italic">
              tatia_zhozhadze_photograph
            </h1>
          </Link>

          <ul className="hidden items-center gap-10 md:flex">
            {menuItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-serif text-lg transition-opacity hover:opacity-60"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            className="text-3xl md:hidden"
          >
            <IoMenu />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <motion.div
              className="relative flex h-full w-full flex-col bg-[#171513] px-8 py-10 text-[#F2E8D5] md:px-16"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
              }}
            >
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="absolute right-6 top-5 text-3xl"
              >
                <IoClose />
              </button>

              <div className="mt-24">
                <p className="mb-8 text-xs uppercase tracking-[0.4em] text-[#B49A70]">
                  ნავიგაცია
                </p>

                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-col gap-6"
                >
                  {menuItems.map((item, index) => (
                    <motion.div key={item.href} variants={itemVariants}>
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="group flex items-center gap-4 text-left font-serif text-2xl transition-colors hover:text-[#B49A70] md:text-4xl"
                      >
                        <span className="text-xs text-[#B49A70]">
                          0{index + 1}
                        </span>

                        <span>{item.label}</span>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              <div className="mt-auto border-t border-white/10 pt-6 text-sm text-white/40">
                © 2026 LOGO. ყველა უფლება დაცულია.
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
