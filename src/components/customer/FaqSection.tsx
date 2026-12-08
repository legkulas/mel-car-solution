'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Kailangan ba talagang magpa-reserve bago pumunta sa talyer?',
    answer:
      'Highly recommended ang mag-book gamit ang aming online scheduler. Sa pamamagitan nito, garantisadong nakalaan ang service bay at master mechanic pagdating mo—walang singitan at walang pag-aaksaya ng oras sa mahabang pila. Tumatanggap din kami ng emergency walk-ins kung may available na bay.',
  },
  {
    question: 'May downpayment ba o bayad ang pag-book ng schedule online?',
    answer:
      'Wala pong downpayment! 100% libre ang pag-reserve ng iyong oras. Babayaran mo lamang ang pinal na halaga ng piyesa at serbisyo sa mismong shop pagkatapos magawa ang iyong sasakyan at makapag-road test kayo kasama ang mekaniko.',
  },
  {
    question: 'Anong mga mode of payment ang tinatanggap sa shop?',
    answer:
      'Tumatanggap kami ng GCash, Maya, Bank Transfer (InstaPay/PESONet), at Cash. Nagbibigay kami ng opisyal na breakdown receipt para sa lahat ng piyesa at serbisyo.',
  },
  {
    question: 'Nalusong ang kotse ko sa baha noong nakaraang bagyo. Kailan dapat ipa-check?',
    answer:
      'Kapag ang baha ay umabot sa kalahati ng gulong o lampas dito, ipinapayo na huwag patagalin ang inspection. Ang tubig-baha ay maaaring maghalo sa gear oil o differential fluid, at mag-washout ng grasa sa wheel bearings at brake calipers. Ang aming Tag-Ulan Underchassis Audit ay partikular na ginawa para maiwasan ang mamahaling sira.',
  },
  {
    question: 'Garantisado ba na walang sisingit sa aking nakareserbang bay?',
    answer:
      'Opo! Gumagamit ang aming system ng database exclusion locking. Kapag na-confirm ang iyong schedule, naka-lockout ang bay na iyon at hindi na puwedeng mai-book ng iba o maibigay sa basta walk-in.',
  },
  {
    question: 'Original at genuine ba ang mga langis at piyesang ikinakabit?',
    answer:
      '100% genuine at OEM-grade fluids at filters lamang ang ginagamit namin. Bawat container ng langis ay binubuksan sa harap ng may-ari ng sasakyan bago isalin sa makina.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-section-heading"
      className="motix-faq-section"
    >
      <div className="motix-faq-container">
        {/* Section Header */}
        <div className="motix-faq-header">
          <div className="motix-faq-badge">
            <HelpCircle className="w-3.5 h-3.5 text-[#f4581f]" aria-hidden="true" />
            <span>Mga Karaniwang Tanong ng Motorista</span>
          </div>
          <h2
            id="faq-section-heading"
            className="motix-faq-title"
          >
            Frequently Asked Questions (FAQ)
          </h2>
          <p className="motix-faq-subtitle">
            Lahat ng kailangan mong malaman tungkol sa bay reservation, piyesa, at bayaran.
          </p>
        </div>

        {/* Accordion List Inspired by Reference Sheets 4 & 6 */}
        <div className="motix-faq-list" role="region" aria-label="Frequently Asked Questions Accordion">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const contentId = `faq-content-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={index}
                className="motix-faq-item"
              >
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  className="motix-faq-trigger"
                >
                  <span className="motix-faq-question">{item.question}</span>
                  <div
                    className={`motix-faq-icon-box ${
                      isOpen ? 'motix-faq-icon-box-open' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={contentId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="motix-faq-answer"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
