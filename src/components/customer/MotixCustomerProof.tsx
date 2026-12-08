import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function MotixCustomerProof() {
  return (
    <section
      aria-label="Customer satisfaction and driver reviews"
      className="motix-proof-section"
    >
      <div className="motix-proof-container">
        <div className="motix-proof-grid">
          {/* Left Column: Overlapping Avatars & Headline */}
          <ScrollReveal animation="slide-left" className="motix-proof-left-col">
            <div className="motix-proof-avatar-cluster">
              {/* Overlapping Avatar Circles */}
              <div className="motix-proof-avatar-overlap">
                <div className="motix-proof-avatar-circle">
                  <Image
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                    alt="Customer portrait"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="motix-proof-avatar-circle bg-slate-400">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                    alt="Customer portrait"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="motix-proof-avatar-circle bg-slate-500">
                  <Image
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
                    alt="Customer portrait"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Rating Text */}
              <div className="motix-proof-ratings-text">
                <span className="motix-proof-ratings-score">
                  Ratings <span className="text-amber-500">★ 4.9</span>
                </span>
                <span className="motix-proof-ratings-count">
                  Loved by more than 1,800 motorists!
                </span>
              </div>
            </div>

            {/* Large Bold Metric Headline */}
            <h2 className="motix-proof-headline">
              12.5K+ Happy Customers <br />
              in Metro Manila & Luzon
            </h2>
          </ScrollReveal>

          {/* Right Column: Featured Testimonial Quote */}
          <ScrollReveal animation="slide-right" delayMs={120} className="motix-proof-quote-card">
            {/* 5 Stars in Brand Orange */}
            <div className="motix-proof-quote-stars" aria-label="5 out of 5 stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#f4581f] text-[#f4581f]" />
              ))}
            </div>

            {/* Quote Body */}
            <blockquote className="motix-proof-quote-body">
              &ldquo;Awesome experience! The mechanics at Mel Gives Car Solution were incredibly professional and quick. I brought my Toyota Vios in for a brake fix and PMS, and they got it done on time without any surprise charges!&rdquo;
            </blockquote>

            {/* Author Attribution */}
            <div className="motix-proof-quote-author">
              <span className="motix-proof-quote-name">Eduardo M.</span>
              <span className="motix-proof-quote-meta">Toyota Vios 2019 Owner · Quezon City</span>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
