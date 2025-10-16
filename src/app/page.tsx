"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const Page: React.FC = () => {
  // generate floating sand particles
  const [particles, setParticles] = useState<{ id: number; left: string; size: number; duration: number }[]>([]);
  useEffect(() => {
    const arr = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.round(Math.random() * 18) + 8,
      duration: +(Math.random() * 6 + 6).toFixed(2),
    }));
    setParticles(arr);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden font-sans antialiased bg-gradient-to-b from-yellow-50 via-orange-100 to-pink-50 text-slate-900">
      {/* -- Animated warm gradient (moving) */}
      <motion.div
        aria-hidden
        className="absolute inset-0"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        style={{
          background:
            "linear-gradient(90deg, rgba(255,239,213,0.6) 0%, rgba(255,205,148,0.6) 35%, rgba(255,178,102,0.6) 65%, rgba(255,140,84,0.6) 100%)",
          backgroundSize: "200% 200%",
          zIndex: 0,
          mixBlendMode: "overlay",
        }}
      />

      {/* -- Moving sun / moon icon */}
      <motion.div
        aria-hidden
        className="absolute -top-10 left-1/4 text-6xl opacity-80"
        animate={{ x: ["-10%", "120%"] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        style={{ zIndex: 1 }}
      >
        ☀️
      </motion.div>

      {/* -- Floating sand particles */}
      <div aria-hidden className="absolute inset-0 pointer-events-none z-10">
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute bottom-0 rounded-full bg-yellow-200/60 blur-sm"
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animation: `rise${p.id} ${p.duration}s linear infinite`,
              opacity: 0.9,
            }}
          />
        ))}
      </div>

      {/* -- Header / nav */}
      <header className="relative z-20">
        <nav className="flex items-center justify-between px-5 py-4 md:px-12 bg-white/60 backdrop-blur-sm shadow-sm">
          <h1 className="text-xl md:text-2xl font-extrabold text-orange-600">🏜 Desert Adventure</h1>
          <ul className="flex gap-5 text-sm md:text-base">
            <li><a href="#home" className="hover:underline">Home</a></li>
            <li><a href="#about" className="hover:underline">About</a></li>
            <li><a href="#contact" className="hover:underline">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* -- Page content */}
      <section id="home" className="relative z-20 flex flex-col items-center text-center pt-10 pb-20 px-6 md:px-24">
        <div className="max-w-4xl">
          <h2 className="text-4xl md:text-6xl font-extrabold text-orange-600 drop-shadow-lg">Welcome to Desert Adventure</h2>
          <p className="mt-4 text-lg md:text-xl text-slate-700">
            Feel the golden dunes, warm winds and endless horizons. Explore stories, photos and travel tips from the sands.
          </p>

          {/* hero images */}
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            <div className="w-64 h-40 relative rounded-2xl overflow-hidden shadow-xl">
              <Image src="/d1.jpg" alt="Desert dune" fill style={{ objectFit: "cover" }} />
            </div>
            <div className="w-64 h-40 relative rounded-2xl overflow-hidden shadow-xl">
              <Image src="/d2.jpg" alt="Desert caravan" fill style={{ objectFit: "cover" }} />
            </div>
            <div className="w-64 h-40 relative rounded-2xl overflow-hidden shadow-xl">
              <Image src="/d3.jpg" alt="Oasis" fill style={{ objectFit: "cover" }} />
            </div>
          </div>

          {/* short CTA */}
          <div className="mt-8 flex justify-center gap-4">
            <a href="#about" className="inline-block bg-orange-500 text-white px-6 py-2 rounded-full shadow hover:bg-orange-600 transition">Explore Stories</a>
            <a href="#contact" className="inline-block border border-orange-300 text-orange-700 px-6 py-2 rounded-full hover:bg-orange-50 transition">Book a Tour</a>
          </div>
        </div>
      </section>

      {/* -- About (About you / "mery bary m") */}
      <section id="about" className="relative z-20 bg-white/60 backdrop-blur-sm mx-4 md:mx-20 rounded-2xl py-12 px-6 md:px-16 shadow-lg -mt-8">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-44 h-44 relative rounded-full overflow-hidden shadow-2xl flex-shrink-0 mx-auto md:mx-0">
            <Image src="/s.jpg" alt="Samra Manak" fill style={{ objectFit: "cover" }} />
          </div>

          <div className="text-left">
            <h3 className="text-2xl font-bold text-orange-600">About Samra Manak</h3>
            <p className="mt-3 text-slate-700">
              Samra Manak is a passionate desert explorer and creative web designer who builds colorful travel pages and visual stories.
              She captures desert light, local culture and hidden oases — sharing tips for safe, beautiful desert trips.
            </p>
            <ul className="mt-4 text-sm text-slate-600 space-y-1">
              <li>• Desert guide & travel blogger</li>
              <li>• Photographer of landscapes & night skies</li>
              <li>• Lover of warm colors, music and storytelling</li>
            </ul>
          </div>
        </div>
      </section>

      {/* -- Contact */}
      <section id="contact" className="relative z-20 py-12 px-6 md:px-24">
        <div className="max-w-3xl mx-auto bg-gradient-to-r from-yellow-50 to-pink-50 rounded-2xl p-8 shadow-xl text-center">
          <h3 className="text-2xl font-bold text-orange-600">Contact / Book a Trip</h3>
          <p className="mt-3 text-slate-700">For tours, photoshoots or collaboration, reach out below.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-3">
              <input className="p-3 rounded-lg border" placeholder="Your name" />
              <input className="p-3 rounded-lg border" placeholder="Phone or email" />
            </div>
            <div>
              <textarea className="w-full h-full p-3 rounded-lg border" placeholder="Message / trip details" />
            </div>
          </div>

          <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-full shadow hover:bg-orange-600 transition">Send Message</button>

          <div className="mt-6 text-sm text-slate-700">
            <p>Creator: <strong>Samra Manak</strong></p>
            <p>Phone: <strong></strong></p>
          </div>
        </div>
      </section>

      <footer className="relative z-20 text-center py-6 text-sm text-slate-600">
        © {new Date().getFullYear()} Desert Adventure — Designed by Samra Manak
      </footer>

      {/* -- Bubble / particle animations keyframes */}
      <style jsx>{`
        @keyframes rise0 { from { transform: translateY(0) scale(1); opacity: 0.9 } to { transform: translateY(-110vh) scale(1.2); opacity: 0 } }
        @keyframes rise1 { from { transform: translateY(0) scale(1); opacity: 0.9 } to { transform: translateY(-110vh) scale(1.2); opacity: 0 } }
        /* generic rise keyframe - use same for all */
        ${Array.from({ length: 20 }).map((_, i) => `@keyframes rise${i} { from { transform: translateY(0) scale(1); opacity: 0.9 } to { transform: translateY(-110vh) scale(1.2); opacity: 0 } }`).join("\n")}
      `}</style>
    </main>
  );
};

export default Page;
