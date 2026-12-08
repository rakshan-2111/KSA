"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/site-content";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-2xl border border-[#E5DFD3] bg-white shadow-xs transition-shadow hover:shadow-md"
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#0B1E33] sm:px-6 sm:py-5"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#0D6E6E] transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-[#EA580C]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              hidden={!isOpen}
              className="border-t border-[#E5DFD3]/70 bg-[#FBF9F5]/70 px-5 py-4 text-sm leading-relaxed text-[#475569] sm:px-6"
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
