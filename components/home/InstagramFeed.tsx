"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/lib/constants";
import { InstagramIcon } from "@/components/ui/Icons";
import { SectionHeader } from "@/components/ui/SectionHeader";

const INSTAGRAM_POSTS = [
  { id: "ig1", src: "/images/hero-hands.png", caption: "Bridal perfection" },
  { id: "ig2", src: "/images/gallery-arabic.png", caption: "Arabic elegance" },
  { id: "ig3", src: "/images/gallery-minimal.png", caption: "Minimal & modern" },
  { id: "ig4", src: "/images/gallery-festival.png", caption: "Festive celebrations" },
  { id: "ig5", src: "/images/gallery-indo-arabic.png", caption: "Indo-Arabic fusion" },
  { id: "ig6", src: "/images/gallery-bridal.png", caption: "Royal bridal artistry" },
  { id: "ig7", src: "/images/card-1.png", caption: "Intricate heritage motifs" },
  { id: "ig8", src: "/images/card-2.png", caption: "Delicate floral trails" },
  { id: "ig9", src: "/images/card-3.png", caption: "Mandala symmetry" },
];

export default function InstagramFeed() {
  return (
    <section
      className="section-padding"
      id="instagram"
      aria-labelledby="instagram-heading"
      style={{ background: "linear-gradient(180deg, #FAF6F0 0%, #F5EDE0 100%)" }}
    >
      <div className="container-luxury">
        <SectionHeader
          id="instagram-heading"
          subtitle="@MehndiElan"
          title="Follow Our Journey"
          description="Daily design inspiration, behind-the-scenes moments, and bridal transformations. Join 50,000+ followers celebrating the art of mehndi."
        />

        {/* Grid */}
        <div className="grid grid-cols-3 gap-2.5 md:gap-4 max-w-3xl mx-auto">
          {INSTAGRAM_POSTS.map((post, i) => (
            <motion.a
              key={post.id}
              href={SITE_CONFIG.instagram}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="aspect-square rounded-xl overflow-hidden relative group cursor-pointer block border border-gold/20 shadow-luxury"
              aria-label={`View Instagram post: ${post.caption}`}
            >
              <Image
                src={post.src}
                alt={post.caption}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 33vw, 250px"
                loading="lazy"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2 p-3 text-center"
                style={{ background: "rgba(42, 10, 16, 0.65)" }}
                aria-hidden="true"
              >
                <InstagramIcon className="w-6 h-6 text-[#E8C86D]" />
                <p className="text-[#FAF6EE] text-xs font-body font-medium leading-tight">
                  {post.caption}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <a
            href={SITE_CONFIG.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
            aria-label="Follow Mehndi Élan on Instagram"
          >
            <InstagramIcon className="w-4 h-4" />
            Follow on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
