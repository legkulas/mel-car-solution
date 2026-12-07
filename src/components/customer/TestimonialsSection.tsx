import React from 'react';
import { Star, ShieldCheck } from 'lucide-react';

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
      className="py-14 bg-gradient-to-b from-blue-50/50 via-slate-50 to-white border-t border-blue-100"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
            <span>1,800+ Verified Customer Ratings</span>
          </div>
          <h2
            id="testimonials-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-950 tracking-tight"
          >
            Tunay na Kwento ng mga Pilipinong Motorista
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium">
            Basahin ang karanasan ng mga driver na nagtitiwala sa serbisyong walang singitan at presyong tapat.
          </p>
        </div>

        {/* Reviews Grid Inspired by Reference Sheets 3 & 6 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((review, idx) => (
            <article
              key={idx}
              className="bg-white rounded-2xl border-2 border-slate-200 hover:border-blue-400 p-6 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  {/* Star Rating */}
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                    Verified Customer
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic relative">
                  &ldquo;{review.feedback}&rdquo;
                </p>
              </div>

              {/* Author Meta */}
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm">
                    {review.name}
                  </h3>
                  <span className="text-[11px] text-slate-500 font-medium">
                    {review.location}
                  </span>
                </div>

                <div className="text-right">
                  <span className="inline-block text-[11px] font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-md">
                    🚗 {review.vehicle}
                  </span>
                  <span className="block text-[10px] text-slate-500 font-medium mt-0.5">
                    {review.serviceReceived}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
