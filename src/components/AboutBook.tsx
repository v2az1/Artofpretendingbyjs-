/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookOpen, Calendar, MapPin, Award } from "lucide-react";
import bookCoverImg from "../assets/images/The Art of Pretending It Doesn't Hurt (3).png";

export default function AboutBook() {
  return (
    <section
      id="about-book"
      className="relative w-full bg-[#0b1622] py-24 md:py-32 overflow-hidden border-b border-slate-900"
      aria-label="About the Book Section"
    >
      {/* Background organic light glows */}
      <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-[#8ba2b5]/5 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] left-[5%] w-[350px] h-[350px] bg-gold-500/2 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#8ba2b5] block mb-3 font-medium">
            Discover the Journey
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-slate-100 font-medium tracking-wide">
            About Book
          </h2>
          <div className="w-12 h-[1px] bg-gold-500/40 mx-auto mt-6"></div>
        </div>

        {/* 3D Mockup and Blurb Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center mb-24">
          
          {/* Left: Interactive 3D CSS Book Mockup with Floating Pedestal */}
          <div className="col-span-1 lg:col-span-5 flex flex-col items-center justify-center">
            
            {/* The Floating Container with Perspective */}
            <div
              className="relative w-[280px] h-[390px] md:w-[320px] md:h-[430px] flex items-center justify-center group select-none"
              style={{ perspective: "1200px" }}
            >
              
              {/* Floating Animation Wrapper (preserves 3D context) */}
              <div className="animate-float-book relative z-10" style={{ transformStyle: "preserve-3d", WebkitTransformStyle: "preserve-3d" }}>
                
                {/* 3D Book Box (2:3 aspect matches the real front cover artwork) */}
                <div 
                  className="book-3d w-[220px] h-[330px] md:w-[240px] md:h-[360px] relative"
                >
                  
                  {/* Spine Side (-X face, exact 30px thickness) */}
                  <div 
                    className="absolute bg-[#111317] h-full overflow-hidden shadow-2xl"
                    style={{
                      width: "30px",
                      left: "0px",
                      top: "0px",
                      transform: "rotateY(-90deg) translateZ(15px)",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                  >
                    <img 
                      src={bookCoverImg} 
                      alt="Spine of The Art Of Pretending: It Doesn't Hurt" 
                      className="absolute top-0 left-0 h-full max-w-none"
                      style={{
                        width: "915%",
                        height: "100%",
                        objectFit: "fill",
                      }}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/35 pointer-events-none"></div>
                  </div>

                  {/* Page Edges Side (Right Side, +X face, width-independent) */}
                  <div 
                    className="absolute h-[98%] w-[28px] shadow-inner"
                    style={{
                      right: "0px",
                      top: "1%",
                      transform: "rotateY(90deg) translateZ(12px)",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      backgroundColor: "#f3eee3",
                      backgroundImage: "repeating-linear-gradient(to right, #f7f3ea 0px, #f7f3ea 1px, #e1d9ca 2px, #faf7f2 3px)",
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/20 pointer-events-none"></div>
                  </div>

                  {/* Top Page Edges (-Y face) */}
                  <div
                    className="absolute h-[28px]"
                    style={{
                      left: "1px",
                      right: "2px",
                      top: "0px",
                      transform: "rotateX(90deg) translateZ(12px)",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      backgroundColor: "#f3eee3",
                      backgroundImage: "repeating-linear-gradient(to bottom, #f7f3ea 0px, #f7f3ea 1px, #e1d9ca 2px, #faf7f2 3px)",
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-black/10 pointer-events-none"></div>
                  </div>

                  {/* Bottom Page Edges (+Y face) */}
                  <div
                    className="absolute h-[28px]"
                    style={{
                      left: "1px",
                      right: "2px",
                      bottom: "0px",
                      transform: "rotateX(-90deg) translateZ(12px)",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      backgroundColor: "#ebe4d6",
                      backgroundImage: "repeating-linear-gradient(to bottom, #ebe4d6 0px, #ebe4d6 1px, #d8cfbe 2px, #f0eadc 3px)",
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/15 pointer-events-none"></div>
                  </div>

                  {/* Front Cover Face (+Z face, cropped cleanly to exclude baked-in spine) */}
                  <div 
                    className="absolute inset-0 w-full h-full rounded-r-[3px] overflow-hidden shadow-2xl bg-[#0b1622]"
                    style={{
                      transform: "translateZ(15px)",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                  >
                    <img 
                      src={bookCoverImg} 
                      alt="Front Cover of The Art Of Pretending: It Doesn't Hurt" 
                      className="absolute top-0 right-0 h-full max-w-none"
                      style={{
                        width: "112.44%",
                        height: "100%",
                        objectFit: "fill",
                      }}
                      referrerPolicy="no-referrer"
                    />
                    {/* Subtle spine-fold highlight & glossy sheen */}
                    <div className="absolute top-0 left-0 w-2.5 h-full bg-gradient-to-r from-black/35 to-transparent pointer-events-none"></div>
                    <div className="absolute top-0 left-2.5 w-1 h-full bg-white/10 pointer-events-none"></div>
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-white/5 to-white/10 pointer-events-none"></div>
                  </div>

                  {/* Back Cover Face (-Z face) */}
                  <div 
                    className="absolute inset-0 w-full h-full bg-[#08101a] rounded-l-[3px] border border-slate-900 p-6 flex flex-col justify-between text-slate-300"
                    style={{
                      transform: "rotateY(180deg) translateZ(15px)",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                  >
                    <div className="flex flex-col space-y-3">
                      <h4 className="font-serif italic text-sm text-slate-100 border-b border-slate-900/60 pb-2">
                        We all pretend sometimes...
                      </h4>
                      <p className="font-sans text-[9px] leading-relaxed text-slate-400">
                        The Art Of Pretending: It Doesn't Hurt explores the hidden struggles many carry in silence: loneliness, homesickness, and the heavy pressure to appear okay. It uncovers the feelings left unspoken.
                      </p>
                    </div>
                    <div className="flex justify-between items-end border-t border-slate-900/60 pt-4">
                      <div className="flex flex-col">
                        <span className="font-sans text-[7px] uppercase tracking-wider text-slate-500">ISBN-13</span>
                        <span className="font-mono text-[8px] text-slate-400">978-969-721-0</span>
                      </div>
                      <div className="w-10 h-10 bg-white p-0.5 rounded-sm">
                        <div className="w-full h-full bg-slate-950 flex items-center justify-center">
                          <span className="font-mono text-[6px] text-white text-center leading-none">QR CODE</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

              {/* Glowing Pedestal Reflection & Drop Shadow */}
              <div className="absolute bottom-[-12px] left-1/2 -translate-x-1/2 w-[170px] h-[16px] bg-black/45 rounded-full filter blur-[10px] animate-float-shadow z-0"></div>
              <div className="absolute bottom-[-9px] left-1/2 -translate-x-1/2 w-[115px] h-[6px] bg-[#d4af37]/10 rounded-full filter blur-[6px] z-0"></div>
            </div>

            <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.25em] text-[#8ba2b5] text-center max-w-xs leading-relaxed opacity-70">
              Real book cover artwork shown
            </p>
          </div>

          {/* Right: Detailed Blurb and Book Spec Card */}
          <div className="col-span-1 lg:col-span-7 flex flex-col space-y-8">
            
            <div className="border-l-[2px] border-gold-500/40 pl-6 space-y-4">
              <h3 className="font-serif text-2xl md:text-3xl italic text-slate-100 font-medium">
                "Behind every 'I'm fine' is a world waiting to be understood."
              </h3>
              <p className="font-sans text-sm md:text-base leading-relaxed text-slate-300">
                A deeply personal companion for anyone who has ever smiled while quietly falling apart. Written from a place of acute psychological understanding and creative empathy, this book is an emotional sanctuary.
              </p>
            </div>

            <p className="font-sans text-sm md:text-base leading-relaxed text-slate-300">
              The Art Of Pretending: It Doesn't Hurt uncovers the hidden battles we fight in silence. From loneliness, homesickness, and relationship distances to family expectations and heavy self-doubt, author Javeria Naseer acts as a gentle guide. She explains the psychological survival mechanisms behind why we construct masks, and how we can slowly, safely dismantle them to build genuine connections with ourselves.
            </p>

            {/* Spec Cards Container */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              
              <div className="bg-[#070e16]/80 border border-slate-900/60 p-4 rounded-sm flex flex-col justify-between">
                <div className="flex items-center text-gold-400 mb-2">
                  <Award size={16} />
                  <span className="font-sans text-[10px] uppercase tracking-wider text-slate-400 ml-2 font-medium">Genre</span>
                </div>
                <span className="font-serif text-sm text-slate-200 font-medium">Self-Help Guide</span>
              </div>

              <div className="bg-[#070e16]/80 border border-slate-900/60 p-4 rounded-sm flex flex-col justify-between">
                <div className="flex items-center text-gold-400 mb-2">
                  <BookOpen size={16} />
                  <span className="font-sans text-[10px] uppercase tracking-wider text-slate-400 ml-2 font-medium">Chapters</span>
                </div>
                <span className="font-serif text-sm text-slate-200 font-medium">21 Chapters Journey</span>
              </div>

              <div className="bg-[#070e16]/80 border border-slate-900/60 p-4 rounded-sm flex flex-col justify-between">
                <div className="flex items-center text-gold-400 mb-2">
                  <Calendar size={16} />
                  <span className="font-sans text-[10px] uppercase tracking-wider text-slate-400 ml-2 font-medium">Published</span>
                </div>
                <span className="font-serif text-sm text-slate-200 font-medium">2026 Edition</span>
              </div>

              <div className="bg-[#070e16]/80 border border-slate-900/60 p-4 rounded-sm flex flex-col justify-between">
                <div className="flex items-center text-gold-400 mb-2">
                  <MapPin size={16} />
                  <span className="font-sans text-[10px] uppercase tracking-wider text-slate-400 ml-2 font-medium">Origin</span>
                </div>
                <span className="font-serif text-sm text-slate-200 font-medium">Pakistan</span>
              </div>

            </div>

            {/* External Call to action triggers */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#sanctuary"
                className="px-6 py-3 bg-[#d4af37] hover:bg-[#c5a059] text-[#0b1622] rounded-sm font-sans text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 shadow-lg shadow-gold-500/10 hover:shadow-gold-500/20"
              >
                Enter the Sanctuary
              </a>
              <a
                href="#excerpt"
                className="px-6 py-3 bg-transparent border border-slate-700 hover:border-gold-500 text-slate-300 hover:text-gold-400 rounded-sm font-sans text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300"
              >
                Read Excerpt
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
