"use client";

import Image from "next/image";
import { useState } from "react";

/* ─── DATA ─────────────────────────────────────────────── */

const services = [
  {
    icon: "🖥️",
    title: "IT Infrastructure Setup",
    desc: "We design and install the right computers, servers, and networks for your office — no jargon, no fuss.",
  },
  {
    icon: "☁️",
    title: "Cloud & Data Backup",
    desc: "Your important files are automatically saved and protected online so you never lose a thing.",
  },
  {
    icon: "🔒",
    title: "Cybersecurity Protection",
    desc: "We keep hackers out and your tenant data safe with smart, always-on security systems.",
  },
  {
    icon: "🏢",
    title: "Property Management Software",
    desc: "Custom software that helps you manage tenants, collect rent, and track leases — all in one place.",
  },
  {
    icon: "📞",
    title: "IT Helpdesk Support",
    desc: "Something broke? Our team is one call away. Fast, friendly support for your whole office.",
  },
  {
    icon: "📊",
    title: "Digital Reports & Dashboards",
    desc: "Live dashboards showing rent collection, occupancy rates, and business numbers at a glance.",
  },
];

const features = [
  "Tailored IT solutions for property & tenancy companies",
  "Fast response helpdesk — issues resolved same day",
  "Secure cloud storage — your data is always protected",
  "Easy-to-use dashboards, no training required",
  "Transparent pricing with no hidden charges",
  "Local Malaysian team, available Mon–Fri",
];

const reviews = [
  {
    name: "Hafizah Razali",
    company: "Razali Property Group",
    stars: 5,
    quote:
      "SISB completely changed how we manage our 12 properties. Everything is now online and our team saves hours every week.",
  },
  {
    name: "David Lim",
    company: "Lim & Sons Tenancy Sdn Bhd",
    stars: 5,
    quote:
      "Their helpdesk team is amazing. Any IT problem we have, they fix it fast. No more waiting days for a technician.",
  },
  {
    name: "Nurul Ain Mohd",
    company: "Gemilang Realty",
    stars: 5,
    quote:
      "The rent dashboard they built for us is brilliant. I can see everything from my phone — even when I'm travelling.",
  },
];

/* ─── NAVBAR ────────────────────────────────────────────── */

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["Services", "Features", "Reviews", "Contact"];

  return (
    <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <Image
            src="/logo.webp"
            alt="SISB Logo"
            width={40}
            height={40}
            className="rounded-lg object-contain"
          />
          <span className="font-bold text-xl text-gray-900">
            SISB <span className="text-violet-600">Sdn Bhd</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-gray-600 hover:text-violet-600 font-medium transition-colors text-sm"
            >
              {l}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm shadow-sm"
          >
            Get a Free Quote
          </a>
        </nav>

        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 pb-6 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-gray-600 hover:text-violet-600 font-medium py-1"
              onClick={() => setOpen(false)}
            >
              {l}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-violet-600 text-white font-semibold px-5 py-3 rounded-lg text-center"
            onClick={() => setOpen(false)}
          >
            Get a Free Quote
          </a>
        </div>
      )}
    </header>
  );
}

/* ─── HERO ──────────────────────────────────────────────── */

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-violet-700 via-violet-600 to-indigo-500"
    >
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-400 opacity-20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-300 opacity-20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-6xl mx-auto px-6 pt-28 pb-20 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — text */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 text-white/90 text-sm font-medium px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Serving Tenancy Companies Across Malaysia
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              All-in-One IT <br />
              <span className="text-yellow-300">Solutions</span> for <br />
              Property Managers
            </h1>

            <p className="text-violet-100 text-lg leading-relaxed mb-8 max-w-md">
              SISB Sdn Bhd helps tenancy companies run smoother, safer, and smarter — with IT systems built specifically for your industry.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="#contact"
                className="bg-white text-violet-700 hover:bg-yellow-300 hover:text-violet-900 font-bold text-base px-8 py-4 rounded-xl transition-all shadow-lg text-center"
              >
                Get a Free Quote →
              </a>
              <a
                href="#services"
                className="border border-white/40 hover:border-white text-white font-semibold text-base px-8 py-4 rounded-xl transition-all text-center"
              >
                Our Services
              </a>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 pt-4 border-t border-white/20">
              {[
                { num: "200+", label: "Properties Managed" },
                { num: "10+", label: "Years Experience" },
                { num: "98%", label: "Client Satisfaction" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-extrabold text-yellow-300">{s.num}</div>
                  <div className="text-violet-200 text-xs mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual card */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative w-full max-w-sm">
              {/* Floating card */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <Image src="/logo.webp" alt="SISB" width={48} height={48} className="rounded-xl" />
                  <div>
                    <div className="text-white font-bold text-lg">SISB Platform</div>
                    <div className="text-violet-200 text-sm">IT Management Dashboard</div>
                  </div>
                </div>

                {/* Fake dashboard items */}
                <div className="space-y-3 mb-6">
                  {[
                    { label: "Active Properties", val: "148", color: "bg-green-400" },
                    { label: "Rent Collected", val: "RM 94,200", color: "bg-yellow-400" },
                    { label: "Open IT Tickets", val: "3", color: "bg-red-400" },
                    { label: "Uptime", val: "99.9%", color: "bg-blue-400" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 ${item.color} rounded-full`} />
                        <span className="text-white/80 text-sm">{item.label}</span>
                      </div>
                      <span className="text-white font-bold text-sm">{item.val}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-violet-500/50 rounded-xl px-4 py-3 text-center text-white/90 text-sm font-medium">
                  ✅ All systems running smoothly
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-yellow-900 font-bold text-xs px-3 py-2 rounded-full shadow-lg">
                Live Dashboard
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── SERVICES ──────────────────────────────────────────── */

function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-violet-600 font-semibold text-sm uppercase tracking-widest">
            What We Do
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-3">
            Our IT Services
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Everything your tenancy business needs to run efficiently — handled by our team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`rounded-2xl p-8 border transition-all hover:-translate-y-1 group ${
                i === 0
                  ? "bg-gradient-to-br from-violet-600 to-indigo-600 border-transparent text-white"
                  : "bg-white border-gray-100 hover:border-violet-200 hover:shadow-md"
              }`}
            >
              <div className="text-4xl mb-5">{s.icon}</div>
              <h3
                className={`text-xl font-bold mb-3 transition-colors ${
                  i === 0 ? "text-white" : "text-gray-900 group-hover:text-violet-600"
                }`}
              >
                {s.title}
              </h3>
              <p className={i === 0 ? "text-violet-100 leading-relaxed" : "text-gray-500 leading-relaxed"}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FEATURES ──────────────────────────────────────────── */

function Features() {
  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — visual */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Central circle */}
              <div className="w-64 h-64 bg-gradient-to-br from-violet-600 to-indigo-500 rounded-full flex items-center justify-center shadow-2xl shadow-violet-200">
                <div className="text-center text-white">
                  <div className="text-5xl mb-2">🛡️</div>
                  <div className="font-bold text-lg">SISB IT</div>
                  <div className="text-violet-200 text-sm">Your IT Partner</div>
                </div>
              </div>

              {/* Orbiting badges */}
              {[
                { emoji: "☁️", label: "Cloud", pos: "-top-6 left-1/2 -translate-x-1/2" },
                { emoji: "🔒", label: "Security", pos: "top-1/2 -right-10 -translate-y-1/2" },
                { emoji: "📊", label: "Reports", pos: "-bottom-6 left-1/2 -translate-x-1/2" },
                { emoji: "📞", label: "Support", pos: "top-1/2 -left-10 -translate-y-1/2" },
              ].map((b) => (
                <div
                  key={b.label}
                  className={`absolute ${b.pos} bg-white shadow-lg rounded-2xl px-4 py-3 flex flex-col items-center gap-1 border border-gray-100`}
                >
                  <span className="text-2xl">{b.emoji}</span>
                  <span className="text-xs font-semibold text-gray-700">{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — list */}
          <div>
            <span className="text-violet-600 font-semibold text-sm uppercase tracking-widest">
              Why Choose Us
            </span>
            <h2 className="text-4xl font-extrabold text-gray-900 mt-3 mb-4">
              Built for Property <br /> Businesses Like Yours
            </h2>
            <p className="text-gray-500 mb-8 text-lg leading-relaxed">
              We understand the day-to-day challenges of managing tenants, rent, and staff — so we build IT systems that actually solve those problems.
            </p>

            <div className="space-y-4">
              {features.map((f) => (
                <div key={f} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-violet-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium">{f}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-block mt-10 bg-violet-600 hover:bg-violet-700 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-md hover:shadow-violet-200 hover:shadow-lg"
            >
              Talk to Our Team →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── REVIEWS ───────────────────────────────────────────── */

function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-violet-600 font-semibold text-sm uppercase tracking-widest">
            What Clients Say
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-3">
            Trusted by Property Companies
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className={`rounded-2xl p-8 border transition-all hover:-translate-y-1 ${
                i === 1
                  ? "bg-gradient-to-br from-violet-600 to-indigo-600 border-transparent shadow-xl shadow-violet-200"
                  : "bg-white border-gray-100 shadow-sm hover:shadow-md hover:border-violet-100"
              }`}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.stars }).map((_, idx) => (
                  <svg key={idx} className="w-5 h-5 fill-amber-400 text-amber-400" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className={`leading-relaxed mb-6 italic text-sm ${i === 1 ? "text-violet-100" : "text-gray-600"}`}>
                &ldquo;{r.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${i === 1 ? "bg-white/20 text-white" : "bg-violet-100 text-violet-700"}`}>
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className={`font-bold text-sm ${i === 1 ? "text-white" : "text-gray-900"}`}>{r.name}</div>
                  <div className={`text-xs ${i === 1 ? "text-violet-200" : "text-gray-500"}`}>{r.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT ───────────────────────────────────────────── */

function ContactForm() {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <span className="text-violet-600 font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-3 mb-6">
              Let&apos;s Talk About Your IT Needs
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              Tell us about your company and we&apos;ll get back to you within one business day with a free, no-obligation quote.
            </p>

            <div className="space-y-5">
              {[
                { icon: "📍", label: "Our Office", val: "No. 12, Jalan Teknologi 3/1, Petaling Jaya, Selangor" },
                { icon: "📞", label: "Phone", val: "+603-XXXX XXXX" },
                { icon: "✉️", label: "Email", val: "hello@sisb.com.my" },
                { icon: "🕐", label: "Business Hours", val: "Mon – Fri, 9am – 6pm" },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-gray-100">
                  <span className="text-2xl">{c.icon}</span>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{c.label}</div>
                    <div className="text-gray-500 text-sm mt-0.5">{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-10">
            {sent ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500">Thank you! We&apos;ll get back to you within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Send Us a Message</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Your Name *</label>
                    <input
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Ahmad bin Ali"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 text-sm focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Company Name *</label>
                    <input
                      name="company"
                      required
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Your Sdn Bhd"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 text-sm focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address *</label>
                  <input
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 text-sm focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+60 12-345 6789"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 text-sm focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">How can we help? *</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your company and what IT problems you'd like to solve..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 text-sm focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold text-base py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-violet-200"
                >
                  Send Message →
                </button>
                <p className="text-center text-gray-400 text-xs">We reply within 1 business day. No spam, ever.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FOOTER ────────────────────────────────────────────── */

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          <div className="flex items-center gap-3">
            <Image src="/logo.webp" alt="SISB Logo" width={36} height={36} className="rounded-lg" />
            <div>
              <div className="text-white font-bold text-lg">SISB Sdn Bhd</div>
              <div className="text-gray-500 text-sm">IT Services for Property Companies</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-8 text-sm">
            {["Services", "Features", "Reviews", "Contact"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-violet-400 transition-colors">
                {l}
              </a>
            ))}
          </div>

          <div className="text-sm text-center md:text-right">
            <div className="text-white">hello@sisb.com.my</div>
            <div className="mt-0.5">+603-XXXX XXXX</div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-sm">
          © {new Date().getFullYear()} SISB Sdn Bhd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

/* ─── PAGE ──────────────────────────────────────────────── */

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Features />
        <Reviews />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
