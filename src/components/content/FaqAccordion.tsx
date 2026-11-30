"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQItem } from "@/types";

interface FaqAccordionProps {
  faqs: FAQItem[];
  locale?: "en" | "hi";
}

export default function FaqAccordion({ faqs, locale = "en" }: FaqAccordionProps) {
  const isHi = locale === "hi";
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4 pt-8">
      <div className="text-center space-y-2 mb-6">
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest flex items-center justify-center gap-1.5">
          <HelpCircle className="w-4 h-4" />
          <span>{isHi ? "अक्सर पूछे जाने वाले सवाल" : "Frequently Asked Questions"}</span>
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
          {isHi ? "जरूरी जानकारी" : "Everything You Need to Know"}
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="glass-panel rounded-2xl border border-zinc-200 overflow-hidden transition-colors"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-bold text-zinc-900 hover:text-emerald-700 transition-colors"
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-emerald-600 transition-transform duration-200 shrink-0 ml-4 ${isOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 text-sm text-zinc-700 leading-relaxed border-t border-zinc-200 pt-3 animate-in fade-in duration-150">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
