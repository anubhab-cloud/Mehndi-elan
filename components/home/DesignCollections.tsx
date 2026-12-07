"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const COLLECTIONS = [
  {
    id: 1,
    number: "01",
    title: "Bridal Majesty",
    description: "Intricate traditional patterns tailored for your wedding day.",
    image: "/images/card-1.png",
    link: "/gallery?category=bridal",
  },
  {
    id: 2,
    number: "02",
    title: "Arabic & Minimalist",
    description: "Delicate modern accents, flowing florals, and contemporary grace.",
    image: "/images/card-2.png",
    link: "/gallery?category=arabic",
  },
  {
    id: 3,
    number: "03",
    title: "Festive Mandalas",
    description: "Timeless celebratory designs for Diwali, Eid, and family gatherings.",
    image: "/images/card-3.png",
    link: "/gallery?category=festival",
  },
];

export default function DesignCollections() {
  return (
    <section
      className="relative bg-[#FAF6EE] section-padding overflow-hidden"
      id="collections"
      aria-labelledby="collections-heading"
    >
      {/* Henna watermark pattern (bottom right) */}
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] pointer-events-none opacity-15 z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='300' height='300' viewBox='0 0 300 300' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='250' cy='250' r='180' stroke='%23C05836' stroke-width='1.5' fill='none'/%3E%3Ccircle cx='250' cy='250' r='120' stroke='%23C29B47' stroke-width='1' stroke-dasharray='4 4'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right bottom",
        }}
        aria-hidden="true"
      />

      <div className="container-luxury relative z-10">
        <SectionHeader
          id="collections-heading"
          subtitle="Signature Styles"
          title="Design Collections"
          description="Explore our curated henna aesthetics — from regal bridal artistry to effortless modern minimalism."
        />

        {/* ── 3 Cards Grid ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {COLLECTIONS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Link href={item.link} className="block group h-full">
                <SpotlightCard
                  spotlightColor="rgba(232, 200, 109, 0.22)"
                  className="collection-card rounded-2xl bg-[#3D0E15] border border-gold/20 flex flex-col h-full"
                >
                  {/* Image container with number badge */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: "linear-gradient(to top, rgba(61,14,21,0.45) 0%, transparent 45%)",
                      }}
                      aria-hidden="true"
                    />

                    {/* Top Left Gold Number Pill */}
                    <div
                      className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full text-[11px] font-body font-bold tracking-widest shadow-md"
                      style={{
                        background: "linear-gradient(135deg, #C9A84C, #E8C86D)",
                        color: "#3D2B1F",
                      }}
                    >
                      {item.number}
                    </div>
                  </div>

                  {/* Dark Maroon Footer Box */}
                  <div className="bg-[#3D0E15] p-6 text-center flex-1 flex flex-col justify-between border-t border-gold/15">
                    <div>
                      <h3 className="font-display text-[#FAF6EE] text-xl font-semibold tracking-wide mb-2 group-hover:text-[#E8C86D] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-[#E8D5B7]/85 text-sm font-body leading-relaxed max-w-xs mx-auto">
                        {item.description}
                      </p>
                    </div>
                    <div className="inline-flex items-center justify-center gap-1.5 mt-4 text-xs font-body font-medium tracking-wider uppercase text-[#E8C86D] group-hover:gap-2.5 transition-all">
                      <span>Explore Collection</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                  </div>
                </SpotlightCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
