"use client";

import React, { useState } from "react";
import { Mail, Send, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Support");
  const [message, setMessage] = useState("");
  const [opened, setOpened] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[FreeVid ${topic}] Message from ${name || "User"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nReply Email: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:mehrapawan070@gmail.com?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-xs font-semibold text-zinc-700">
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Pawan Mehra"
            className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-white text-base sm:text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-xs font-semibold text-zinc-700">
            Your Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-white text-base sm:text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-topic" className="block text-xs font-semibold text-zinc-700">
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-white text-base sm:text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
        >
          <option value="General Support">General Support / Download Help</option>
          <option value="Copyright / DMCA">Copyright / DMCA Request</option>
          <option value="Bug Report">Bug Report</option>
          <option value="Business / Advertising">Business / Advertising</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-semibold text-zinc-700">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can help..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-white text-base sm:text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 resize-y"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity"
        >
          <Send className="w-4 h-4" />
          <span>Send via Email App</span>
        </button>

        <a
          href="mailto:mehrapawan070@gmail.com"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 hover:underline"
        >
          <Mail className="w-3.5 h-3.5" />
          <span>mehrapawan070@gmail.com</span>
        </a>
      </div>

      {opened && (
        <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>
            Your email app has been opened with your message. If it did not open, please email{" "}
            <strong>mehrapawan070@gmail.com</strong> directly.
          </span>
        </div>
      )}
    </form>
  );
}
