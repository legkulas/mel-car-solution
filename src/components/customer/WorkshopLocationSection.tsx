import React from 'react';
import Image from 'next/image';
import { MapPin, Clock, Navigation, ShieldCheck, ExternalLink, Phone } from 'lucide-react';
import CopyPhoneNumberButton from './CopyPhoneNumberButton';
import ScrollReveal from './ScrollReveal';

export interface WorkshopLocationSectionProps {
  onOpenBookingModal?: (options?: { serviceId?: string; step?: number }) => void;
}

export default function WorkshopLocationSection({
  onOpenBookingModal,
}: WorkshopLocationSectionProps = {}) {
  const mapEmbedUrl =
    'https://maps.google.com/maps?q=8%20Narra%20St%20Pacita%20Complex%201%20San%20Pedro%20Laguna&t=&z=15&ie=UTF8&iwloc=&output=embed';
  const googleMapsUrl =
    'https://www.google.com/maps/@14.3445441,121.0573044,14a,75y,359.26h,88.22t/data=!3m7!1e1!3m5!1sywoj_eBnKA6vugkV8Jfh_A!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D1.7808867535663069%26panoid%3Dywoj_eBnKA6vugkV8Jfh_A%26yaw%3D359.25917180442644!7i16384!8i8192?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D';
  const wazeUrl =
    'https://waze.com/ul?q=8%20Narra%20St%20Pacita%20Complex%201%20San%20Pedro%20Laguna&navigate=yes';

  return (
    <section
      id="contact"
      aria-labelledby="location-heading"
      className="mel-location-section"
    >
      <div className="mel-location-container">
        {/* Centered Badge Header */}
        <div className="mel-location-header">
          <div className="mel-location-badge">
            <Navigation className="w-3.5 h-3.5 text-(--primary)" aria-hidden="true" />
            <span>Madaling Puntahan · Waze & Google Maps Ready</span>
          </div>
        </div>

        <div className="mel-location-card">
          {/* Top Section: Workshop Details, Hours & Quick Consultation */}
          <div className="mel-location-grid">
            {/* Workshop Details & Hours */}
            <ScrollReveal animation="slide-left" className="mel-location-details">
              <div>
                <h2
                  id="location-heading"
                  className="mel-location-title"
                >
                  Bisitahin ang Aming Talyer
                </h2>
                <p className="mel-location-subtitle">
                  May maluwag na customer lounge na may aircon, high-speed Wi-Fi, at transparent glass view kung saan puwede mong panoorin ang paggawa sa iyong sasakyan.
                </p>

                {/* Info Items */}
                <div className="mel-location-info-stack">
                  <div className="mel-location-info-item">
                    <div className="mel-location-info-icon">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <strong className="mel-location-info-label">Address & Lokasyon</strong>
                      <span className="mel-location-info-body">
                        Mel Gives Car Solution Workshop, 8 Narra St., Pacita Complex 1, San Pedro, Laguna
                      </span>
                      <span className="mel-location-info-note">
                        (Malapit sa Pacita Commercial Center, accessible via SLEX San Pedro o Susana Heights Exit)
                      </span>
                    </div>
                  </div>

                  <div className="mel-location-info-item">
                    <div className="mel-location-info-icon">
                      <Clock className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <strong className="mel-location-info-label">Oras ng Operasyon</strong>
                      <span className="mel-location-info-body">
                        Lunes hanggang Sabado: 8:00 AM – 5:00 PM
                      </span>
                      <span className="mel-location-info-subtext">
                        Linggo: Reserved for emergency fleet diagnostics
                      </span>
                    </div>
                  </div>

                  {/* Kuya Mel's Direct line */}
                  <div className="mel-location-info-item">
                    <div className="mel-location-info-icon">
                      <Phone className="w-5 h-5 mel-location-phone-icon" aria-hidden="true" />
                    </div>
                    <div>
                      <strong className="mel-location-info-label">Kuya Mel&apos;s Direct line</strong>
                      <div className="mel-location-phone-group">
                        <div className="mel-location-phone-item">
                          <a
                            href="tel:+639063598012"
                            className="mel-location-phone-link"
                          >
                            +63 906 359 8012
                          </a>
                          <CopyPhoneNumberButton phoneNumber="+63 906 359 8012" variant="badge" />
                        </div>
                        <span className="mel-location-phone-separator" aria-hidden="true">|</span>
                        <div className="mel-location-phone-item">
                          <a
                            href="tel:+639332610344"
                            className="mel-location-phone-link"
                          >
                            +63 933 261 0344
                          </a>
                          <CopyPhoneNumberButton phoneNumber="+63 933 261 0344" variant="badge" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reassurance Banner */}
              <div className="mel-location-reassurance">
                <ShieldCheck className="w-4 h-4 text-[#607938] shrink-0" aria-hidden="true" />
                <span>Garantisadong walang singitan kapag may confirmed online appointment.</span>
              </div>
            </ScrollReveal>

            {/* Quick Contact & Action Card (Highlighted in Right Red Box) */}
            <ScrollReveal animation="slide-right" delayMs={120} className="mel-location-quick-card">
              <div>
                <span className="mel-location-quick-badge">
                  Pang-Araw-Araw o Bago Mag-Byahe
                </span>
                <h3 className="mel-location-quick-title">
                  Kailangan ng agarang payo bago bumyahe?
                </h3>
                <p className="mel-location-quick-desc">
                  Tumawag o mag-text sa aming chief mechanic bago umalis para sa Tagaytay, Baguio, o Bicol. Libreng konsultasyon sa telepono.
                </p>
              </div>

              <div className="mel-location-quick-actions">
                <a
                  href="#"
                  onClick={(e) => {
                    if (onOpenBookingModal) {
                      e.preventDefault();
                      onOpenBookingModal({ step: 1 });
                    }
                  }}
                  className="mel-location-book-btn"
                >
                  <span>Magpa-schedule na kay Kuya Mel!</span>
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Bottom Section: Combined Responsive Google Maps Locator */}
          <ScrollReveal animation="fade-up" delayMs={160} className="mel-location-map-wrapper">
            {/* Map Header */}
            <div className="mel-location-map-header">
              <div className="mel-location-map-header-left">
                <MapPin className="mel-location-map-header-pin" aria-hidden="true" />
                <span className="mel-location-map-header-title">
                  8 Narra St, Pacita Complex 1, San Pedro, Laguna
                </span>
              </div>
              <span className="mel-location-map-badge">
                Live Locator
              </span>
            </div>

            {/* Google Maps Embed Frame */}
            <div className="mel-location-map-frame">
              <iframe
                title="Mel Gives Car Solution Workshop Location Map - 8 Narra St, Pacita Complex 1, San Pedro, Laguna"
                src={mapEmbedUrl}
                className="mel-location-map-iframe"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Map Action Links */}
            <div className="mel-location-map-actions">
              <span className="mel-location-map-actions-hint">
                <Navigation className="w-3.5 h-3.5 text-[#CE7F20]" aria-hidden="true" />
                Buksan para sa turn-by-turn navigation:
              </span>
              <div className="mel-location-map-actions-btns">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mel-location-map-link-btn mel-location-map-link-gmaps"
                  aria-label="Open location in Google Maps (opens in new tab)"
                >
                  <MapPin className="w-3.5 h-3.5 lucide-map-pin" aria-hidden="true" />
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3 lucide-external-link" aria-hidden="true" />
                </a>
                <a
                  href={wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mel-location-map-link-btn mel-location-map-link-waze"
                  aria-label="Open location in Waze (opens in new tab)"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Waze</span>
                  <ExternalLink className="w-3 h-3 lucide-external-link" aria-hidden="true" />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
