import React from 'react';
import { Star, ShieldCheck } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface Testimonial {
  name: string;
  location: string;
  vehicle: string;
  rating: number;
  serviceReceived: string;
  feedback: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Eduardo M.',
    location: 'Quezon City',
    vehicle: 'Toyota Vios 1.3 Dual VVT-i (2019)',
    rating: 5,
    serviceReceived: 'Synthetic PMS & Tag-Ulan Underchassis Audit',
    feedback:
      'Sobrang hassle dati magpa-PMS sa casa kasi aabutin ka ng maghapon sa waiting area. Dito kay Sir Mel, naka-book ang oras at pagdating ko nakatoka agad ang bay. Maayos ang paliwanag bawat gamit na langis at filter. Tahimik na ulit ang takbo sa EDSA!',
  },
  {
    name: 'Arlene S.',
    location: 'Makati CBD',
    vehicle: 'Mitsubishi Montero Sport GLX (2021)',
    rating: 5,
    serviceReceived: 'Heavy Traffic Brake Service & Pad Replacement',
    feedback:
      'Laging matigas at may squeak yung preno tuwing stop-and-go sa Buendia. Naayos nila agad in 1 hour. Walang singit na add-on fees, eksakto sa presyong pinag-usapan. GCash payment din kaya walang hassle sa barya.',
  },
  {
    name: 'Capt. Ronald T.',
    location: 'Imus, Cavite',
    vehicle: 'Toyota Innova 2.8 Diesel (2018)',
    rating: 5,
    serviceReceived: 'Radiator Coolant Flush & Computer Diagnostics',
    feedback:
      'Dinala ko rito bago ang aming pampamilyang byahe pa-La Union. Naagapan yung baradong radiator hose na puwede naming itirik sa expressway. Maingat ang mekaniko, malinis magtrabaho at may physical report card ang kotse.',
  },
  {
    name: 'Mark Lester G.',
    location: 'Pasig City',
    vehicle: 'Honda City 1.5 RS (2022)',
    rating: 5,
    serviceReceived: 'Camber Alignment & Wheel Balancing',
    feedback:
      'Nangangabig sa kanan yung manibela gawa ng mga lubak sa C5. Pagkatapos ng computerized alignment dito, swabe at deretso na ang takbo kahit sa high speed. Highly recommended sa mga maingat sa sasakyan.',
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="testimonials-heading"
      className="motix-testimonials-section"
    >
      <div className="motix-testimonials-container">
        {/* Section Header */}
        <div className="motix-testimonials-header">
          <div className="motix-testimonials-badge">
            <ShieldCheck className="w-3.5 h-3.5 text-[#f4581f]" aria-hidden="true" />
            <span>1,800+ Verified Customer Ratings</span>
          </div>
          <h2
            id="testimonials-heading"
            className="motix-testimonials-title"
          >
            Tunay na Kwento ng mga Pilipinong Motorista
          </h2>
          <p className="motix-testimonials-subtitle">
            Basahin ang karanasan ng mga driver na nagtitiwala sa serbisyong walang singitan at presyong tapat.
          </p>
        </div>

        {/* Reviews Grid Inspired by Reference Sheets 3 & 6 */}
        <div className="motix-testimonials-grid">
          {TESTIMONIALS.map((review, idx) => (
            <ScrollReveal
              key={idx}
              delayMs={idx * 110}
              animation="fade-up"
              as="article"
              className="motix-testimonial-card"
            >
              <div>
                <div className="motix-testimonial-card-top">
                  {/* Star Rating */}
                  <div className="motix-testimonial-card-stars" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#f4581f] text-[#f4581f]" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="motix-testimonial-card-verified">
                    Verified Customer
                  </span>
                </div>

                <p className="motix-testimonial-card-quote">
                  &ldquo;{review.feedback}&rdquo;
                </p>
              </div>

              {/* Author Meta */}
              <div className="motix-testimonial-card-footer">
                <div>
                  <h3 className="motix-testimonial-card-name">
                    {review.name}
                  </h3>
                  <span className="motix-testimonial-card-location">
                    {review.location}
                  </span>
                </div>

                <div className="text-right">
                  <span className="motix-testimonial-card-vehicle">
                    🚗 {review.vehicle}
                  </span>
                  <span className="motix-testimonial-card-service">
                    {review.serviceReceived}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
