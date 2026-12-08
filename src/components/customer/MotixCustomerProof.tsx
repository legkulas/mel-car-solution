import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function MotixCustomerProof() {
  return (
    <section
      aria-label="Customer satisfaction and driver reviews"
      className="bg-[#f5f5f5] border-b border-gray-200 py-10 sm:py-14"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column: Overlapping Avatars & Headline */}
          <ScrollReveal animation="slide-left" className="space-y-4">
            <div className="flex items-center gap-3">
              {/* Overlapping Avatar Circles */}
              <div className="flex -space-x-2.5 overflow-hidden">
                <div className="relative w-9 h-9 rounded-full ring-2 ring-white overflow-hidden bg-slate-300">
                  <Image
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                    alt="Customer portrait"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative w-9 h-9 rounded-full ring-2 ring-white overflow-hidden bg-slate-400">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                    alt="Customer portrait"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative w-9 h-9 rounded-full ring-2 ring-white overflow-hidden bg-slate-500">
                  <Image
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
                    alt="Customer portrait"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Rating Text */}
              <div className="text-xs">
                <span className="font-extrabold text-slate-900 block">
                  Ratings <span className="text-amber-500">★ 4.9</span>
                </span>
                <span className="text-slate-500 font-medium text-[11px]">
                  Loved by more than 1,800 motorists!
                </span>
              </div>
            </div>

            {/* Large Bold Metric Headline */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight leading-tight">
              12.5K+ Happy Customers <br />
              in Metro Manila & Luzon
            </h2>
          </ScrollReveal>

          {/* Right Column: Featured Testimonial Quote */}
          <ScrollReveal animation="slide-right" delayMs={120} className="space-y-3 bg-white p-6 sm:p-7 rounded-2xl border border-gray-200 shadow-2xs">
            {/* 5 Stars in Brand Orange */}
            <div className="flex text-[#f4581f] gap-0.5" aria-label="5 out of 5 stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#f4581f] text-[#f4581f]" />
              ))}
            </div>

            {/* Quote Body */}
            <blockquote className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed italic">
              &ldquo;Awesome experience! The mechanics at Mel Gives Car Solution were incredibly professional and quick. I brought my Toyota Vios in for a brake fix and PMS, and they got it done on time without any surprise charges!&rdquo;
            </blockquote>

            {/* Author Attribution */}
            <div className="pt-2 text-xs">
              <span className="font-black text-slate-950 block">Eduardo M.</span>
              <span className="text-slate-500 font-medium">Toyota Vios 2019 Owner · Quezon City</span>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
