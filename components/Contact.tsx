"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  message: string;
}

const INITIAL_FORM: FormState = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="bg-[#F8F5F0] py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
        {/* Left — contact details */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-[#0B1628] mb-8 leading-tight">
            Get In Touch
          </h2>

          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <Phone
                size={20}
                className="text-[#F5A623] mt-1 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <a
                  href="tel:+97440378755"
                  className="block text-[#0B1628] hover:text-[#F5A623] transition-colors duration-200 cursor-pointer"
                >
                  +974 40378755
                </a>
                <a
                  href="tel:+97430946800"
                  className="block text-[#0B1628] hover:text-[#F5A623] transition-colors duration-200 cursor-pointer"
                >
                  +974 30946800
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Mail
                size={20}
                className="text-[#F5A623] mt-1 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <a
                href="mailto:info@mediapenqatar.com"
                className="text-[#0B1628] hover:text-[#F5A623] transition-colors duration-200 cursor-pointer"
              >
                info@mediapenqatar.com
              </a>
            </li>
            <li className="flex items-start gap-4">
              <MapPin
                size={20}
                className="text-[#F5A623] mt-1 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <address className="not-italic text-[#5C6B8A] leading-relaxed">
                PO Box 22618, Al Mamoura Plaza,
                <br />
                Abu Hamour, Doha, Qatar
              </address>
            </li>
          </ul>
        </motion.div>

        {/* Right — form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {submitted ? (
            <div className="bg-[#0B1628] text-white p-10 rounded-sm text-center">
              <p className="font-[family-name:var(--font-playfair)] text-2xl font-semibold mb-3">
                Message Sent!
              </p>
              <p className="text-[#E8D5B0] leading-relaxed">
                Thank you for reaching out. We&apos;ll be in touch shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-[#F5A623] underline underline-offset-4 text-sm cursor-pointer hover:text-[#e8952d] transition-colors duration-200"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-[#0B1628]"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="border border-gray-200 rounded-sm px-4 py-3 text-[#0B1628] placeholder-gray-400
                             focus:outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623]
                             transition-colors duration-200 bg-white"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-[#0B1628]"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="border border-gray-200 rounded-sm px-4 py-3 text-[#0B1628] placeholder-gray-400
                             focus:outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623]
                             transition-colors duration-200 bg-white"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-[#0B1628]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  className="border border-gray-200 rounded-sm px-4 py-3 text-[#0B1628] placeholder-gray-400
                             focus:outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623]
                             transition-colors duration-200 bg-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-[#F5A623] text-[#0B1628] font-semibold px-8 py-4 rounded-sm
                           hover:bg-[#e8952d] transition-colors duration-200 cursor-pointer
                           text-base tracking-wide self-start"
              >
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
