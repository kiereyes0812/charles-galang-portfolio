"use client";

import { useEffect, useRef, useState } from "react";
import emailjs from "emailjs-com";

const contactInfo = [
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    label: "Email",
    value: "charles0302galang@gmail.com",
    href: "mailto:charles0302galang@gmail.com",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    ),
    label: "Phone",
    value: "+63993-607-8560",
    href: "tel:+639936078560",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    label: "Location",
    value: "General Santos City, Philippines",
    href: null,
  },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && e.target.classList.add("visible"),
        ),
      { threshold: 0.1 },
    );
    sectionRef.current
      ?.querySelectorAll(".reveal")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        "service_3bn5477",
        "template_x8nozaj",
        formData,
        "ORiumj4ZKd8aaVfXh",
      );
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <div ref={sectionRef} className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="reveal mb-16 text-center">
          <p className="font-mono text-xs tracking-[0.4em] text-neon-blue/70 uppercase mb-3">
            04 / Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl mb-4">
            <span className="text-star-white">Let's Work</span>
            <br />
            <span className="text-gradient">Together</span>
          </h2>
          <p className="font-body text-star-white/40 text-base max-w-md mx-auto">
            Have a project in mind? Let's create something extraordinary.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
          <div className="lg:col-span-2">
            <div className="reveal space-y-4 mb-10">
              {contactInfo.map((item, i) => (
                <div
                  key={i}
                  className="glass rounded-sm p-5 flex items-start gap-4 group hover:border-violet-bright/40 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-sm bg-violet-mid/50 flex items-center justify-center text-violet-neon flex-shrink-0 group-hover:bg-violet-bright/30 transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-star-white/30 tracking-widest uppercase mb-1">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-body text-star-white/70 hover:text-neon-blue text-sm transition-colors break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-body text-star-white/70 text-sm">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="reveal glass rounded-sm p-6">
              <p className="font-mono text-[10px] text-star-white/30 tracking-widest uppercase mb-4">
                Social Media
              </p>
              <div className="space-y-3">
                <a
                  href="https://www.linkedin.com/in/charlesgalang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-sm bg-[#0077b5]/20 border border-[#0077b5]/30 flex items-center justify-center group-hover:bg-[#0077b5]/40 transition-colors">
                    <svg
                      className="w-4 h-4 text-[#0077b5]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </div>
                  <span className="font-body text-sm text-star-white/50 group-hover:text-star-white transition-colors">
                    linkedin.com/in/charlesgalang
                  </span>
                </a>
                <a
                  href="https://instagram.com/ch4rlesn._g"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-sm bg-pink-500/20 border border-pink-500/30 flex items-center justify-center group-hover:bg-pink-500/40 transition-colors">
                    <svg
                      className="w-4 h-4 text-pink-400"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </div>
                  <span className="font-body text-sm text-star-white/50 group-hover:text-star-white transition-colors">
                    @ch4rlesn._g
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 reveal">
            <div className="glass rounded-sm p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-violet-neon/40 to-transparent" />
              <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-violet-bright/5 blur-3xl pointer-events-none" />

              {status === "success" ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-bright to-electric-blue flex items-center justify-center mb-4 animate-pulse-glow">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="font-display text-xl text-star-white mb-2">
                    Message Sent!
                  </h3>
                  <p className="font-body text-star-white/50 text-sm">
                    I'll get back to you as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 relative">
                  <h3 className="font-display text-sm tracking-[0.3em] text-star-white/40 uppercase mb-6">
                    Send a Message
                  </h3>

                  {status === "error" && (
                    <div className="bg-red-500/10 border border-red-500/30 rounded-sm px-4 py-3">
                      <p className="font-body text-red-400 text-sm">
                        Something went wrong. Please try again or email me
                        directly.
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-[10px] tracking-widest text-star-white/30 uppercase mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 font-body text-star-white text-sm placeholder-star-white/20 focus:outline-none focus:border-violet-neon/50 transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] tracking-widest text-star-white/30 uppercase mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 font-body text-star-white text-sm placeholder-star-white/20 focus:outline-none focus:border-violet-neon/50 transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] tracking-widest text-star-white/30 uppercase mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 font-body text-star-white text-sm placeholder-star-white/20 focus:outline-none focus:border-violet-neon/50 transition-colors"
                      placeholder="Project Inquiry"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] tracking-widest text-star-white/30 uppercase mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 font-body text-star-white text-sm placeholder-star-white/20 focus:outline-none focus:border-violet-neon/50 transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full py-4 font-body font-semibold text-sm tracking-[0.2em] uppercase relative overflow-hidden rounded-sm group disabled:opacity-60"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-violet-bright to-electric-blue" />
                    <span className="absolute inset-0 bg-gradient-to-r from-electric-blue to-violet-neon opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="relative text-white flex items-center justify-center gap-2">
                      {status === "sending" ? (
                        <>
                          <svg
                            className="w-4 h-4 animate-spin"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg
                            className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                            />
                          </svg>
                        </>
                      )}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
