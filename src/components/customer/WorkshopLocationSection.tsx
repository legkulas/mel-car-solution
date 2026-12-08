import React from 'react';
import { MapPin, Clock, Phone, Navigation, ShieldCheck } from 'lucide-react';
import CopyPhoneNumberButton from './CopyPhoneNumberButton';
import ScrollReveal from './ScrollReveal';

export default function WorkshopLocationSection() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="motix-location-section"
    >
      <div className="motix-location-container">
        <div className="motix-location-card">
          {/* Workshop Details & Hours */}
          <ScrollReveal animation="slide-left" className="motix-location-details">
            <div>
              <div className="motix-location-badge">
                <Navigation className="w-3.5 h-3.5 text-[#f4581f]" aria-hidden="true" />
                <span>Madaling Puntahan · Waze & Google Maps Ready</span>
              </div>

              <h2
                id="location-heading"
                className="motix-location-title"
              >
                Bisitahin ang Aming Talyer
              </h2>
              <p className="motix-location-subtitle">
                May maluwag na customer lounge na may aircon, high-speed Wi-Fi, at transparent glass view kung saan puwede mong panoorin ang paggawa sa iyong sasakyan.
              </p>

              {/* Info Items */}
              <div className="motix-location-info-stack">
                <div className="motix-location-info-item">
                  <div className="motix-location-info-icon">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="motix-location-info-label">Address & Lokasyon</strong>
                    <span className="motix-location-info-body">
                      Mel Gives Car Solution Workshop, Service Road, Metro Manila
                    </span>
                    <span className="motix-location-info-note">
                      (5 minuto mula sa highway exit, accessible para sa lahat ng sedans at SUVs)
                    </span>
                  </div>
                </div>

                <div className="motix-location-info-item">
                  <div className="motix-location-info-icon">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="motix-location-info-label">Oras ng Operasyon</strong>
                    <span className="motix-location-info-body">
                      Lunes hanggang Sabado: 8:00 AM – 5:00 PM
                    </span>
                    <span className="motix-location-info-subtext">
                      Linggo: Reserved for emergency fleet diagnostics
                    </span>
                  </div>
                </div>

                <div className="motix-location-info-item">
                  <div className="motix-location-info-icon-emerald">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="motix-location-info-label">Hotline & Customer Support</strong>
                    <div className="motix-location-phone-group">
                      <div className="motix-location-phone-item">
                        <a
                          href="tel:09063598012"
                          className="motix-location-phone-link"
                        >
                          0906 359 8012
                        </a>
                        <CopyPhoneNumberButton phoneNumber="0906-359-8012" variant="badge" />
                      </div>
                      <span className="text-slate-400">·</span>
                      <div className="motix-location-phone-item">
                        <a
                          href="tel:09332610344"
                          className="motix-location-phone-link"
                        >
                          0933 261 0344
                        </a>
                        <CopyPhoneNumberButton phoneNumber="0933-261-0344" variant="badge" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reassurance Banner */}
            <div className="motix-location-reassurance">
              <ShieldCheck className="w-4 h-4 text-[#f4581f] shrink-0" aria-hidden="true" />
              <span>Garantisadong walang singitan kapag may confirmed online appointment.</span>
            </div>
          </ScrollReveal>

          {/* Quick Contact & Action Card */}
          <ScrollReveal animation="slide-right" delayMs={120} className="motix-location-quick-card">
            <div>
              <span className="motix-location-quick-badge">
                Pang-Araw-Araw o Bago Mag-Byahe
              </span>
              <h3 className="motix-location-quick-title">
                Kailangan ng agarang payo bago bumyahe?
              </h3>
              <p className="motix-location-quick-desc">
                Tumawag o mag-text sa aming chief mechanic bago umalis para sa Tagaytay, Baguio, o Bicol. Libreng konsultasyon sa telepono.
              </p>
            </div>

            <div className="motix-location-quick-actions">
              <a
                href="tel:09063598012"
                className="motix-location-call-btn"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Tumawag sa Mekaniko</span>
              </a>
              <a
                href="#booking-wizard"
                className="motix-location-book-btn"
              >
                <span>Mag-book ng Bay Slot</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
