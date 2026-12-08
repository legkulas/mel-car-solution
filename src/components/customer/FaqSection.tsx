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
      className="py-14 bg-white border-t border-gray-200"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fff3ed] text-[#f4581f] text-xs font-bold mb-2 border border-[#fed5c2]">
            <HelpCircle className="w-3.5 h-3.5 text-[#f4581f]" aria-hidden="true" />
            <span>Mga Karaniwang Tanong ng Motorista</span>
          </div>
          <h2
            id="faq-section-heading"
            className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight"
          >
            Frequently Asked Questions (FAQ)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium">
            Lahat ng kailangan mong malaman tungkol sa bay reservation, piyesa, at bayaran.
          </p>
        </div>

        {/* Accordion List Inspired by Reference Sheets 4 & 6 */}
        <div className="space-y-3" role="region" aria-label="Frequently Asked Questions Accordion">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const contentId = `faq-content-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={index}
                className="border-2 border-slate-200 rounded-2xl overflow-hidden transition-all duration-200 bg-white hover:border-[#fed5c2]"
              >
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left font-extrabold text-sm sm:text-base text-slate-900 hover:text-[#f4581f] transition-colors cursor-pointer"
                >
                  <span className="pr-4">{item.question}</span>
                  <div
                    className={`p-1.5 rounded-lg bg-[#fff3ed] text-[#f4581f] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-[#f4581f] text-white' : ''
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
                    className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50"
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
