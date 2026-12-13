"use client";

import { useState, type FormEvent } from "react";
import { profile } from "./data";
import ScrollTextReveal from "./motion/ScrollTextReveal";
import SplitHeading from "./motion/SplitHeading";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio Inquiry from ${name || "Visitor"}`,
          _template: "table",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="px-3 pb-10 pt-20 sm:px-5 sm:pt-24 lg:px-8 lg:pt-28"
    >
      {/* Kartu putih selebar kartu di Hero */}
      <div className="mx-auto w-full max-w-[1440px] rounded-[24px] bg-white px-6 py-14 shadow-[0_20px_60px_-15px_rgba(16,34,47,0.08)] sm:px-12 sm:py-20 lg:px-24 lg:py-28">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Kolom Kiri: Judul & Info Kontak */}
          <div className="flex flex-col justify-between">
            <div>
              <SplitHeading
                id="contact-heading"
                text="Contact Form"
                className="text-3xl font-bold tracking-tight text-[#10222F] sm:text-4xl lg:text-[2.75rem]"
              />

              <ScrollTextReveal
                as="p"
                mode="block"
                delayMs={110}
                className="mt-4 max-w-md text-sm font-light leading-relaxed text-[#10222F]/70 sm:text-[15px]"
              >
                Please contact me directly at{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="font-medium text-[#3F6FF2] transition-opacity hover:underline"
                >
                  {profile.email}
                </a>{" "}
                or drop your info here.
              </ScrollTextReveal>

              <ScrollTextReveal
                as="p"
                mode="words"
                delayMs={200}
                text="Your data will not be shared with anyone else."
                className="mt-6 text-xs font-light text-[#10222F]/55 sm:text-sm"
              />
            </div>
          </div>

          {/* Kolom Kanan: Kolom Input Form */}
          <form onSubmit={handleSubmit} className="w-full space-y-5 lg:ml-auto lg:max-w-[540px]">
            {/* Baris 2 kolom: Full name & Email Address */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-[#10222F]"
                >
                  Full name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  disabled={status === "sending"}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="Your Name"
                  className="w-full rounded-[10px] border border-transparent bg-[#F4F7FE] px-4 py-3 text-sm text-[#10222F] placeholder:text-[#10222F]/40 transition-all focus:border-[#3F6FF2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3F6FF2]/20 disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-[#10222F]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  disabled={status === "sending"}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-[10px] border border-transparent bg-[#F4F7FE] px-4 py-3 text-sm text-[#10222F] placeholder:text-[#10222F]/40 transition-all focus:border-[#3F6FF2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3F6FF2]/20 disabled:opacity-60"
                />
              </div>
            </div>

            {/* Textarea: Your Message */}
            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium text-[#10222F]"
              >
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                disabled={status === "sending"}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Tell me about your project..."
                className="w-full resize-y rounded-[10px] border border-transparent bg-[#F4F7FE] px-4 py-3 text-sm text-[#10222F] placeholder:text-[#10222F]/40 transition-all focus:border-[#3F6FF2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3F6FF2]/20 disabled:opacity-60"
              />
            </div>

            {/* Tombol Send Message */}
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-[8px] bg-[#3F6FF2] px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2f5ee0] hover:shadow-md hover:shadow-[#3F6FF2]/30 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:text-[15px]"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
              {status !== "sending" && (
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              )}
            </button>

            {status === "success" && (
              <p role="status" className="text-center text-xs font-medium text-[#3F6FF2] sm:text-sm">
                Thank you! Your message has been sent successfully.
              </p>
            )}

            {status === "error" && (
              <p role="alert" className="text-center text-xs font-medium text-red-600 sm:text-sm">
                Failed to send message. Please try again or email me directly at {profile.email}.
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Footer ringkas */}
      <footer className="mx-auto mt-14 flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-[#10222F]/10 px-2 pt-6 text-xs text-[#10222F]/70">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#3F6FF2] text-sm font-bold text-white">
          B
        </span>
        <nav className="flex items-center gap-6 font-medium">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#3F6FF2]"
          >
            GitHub ↗
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#3F6FF2]"
          >
            LinkedIn ↗
          </a>
          <a href="#home" className="transition-colors hover:text-[#3F6FF2]">
            Back to top ↑
          </a>
        </nav>
        <span className="font-light text-[#10222F]/60">
          {profile.name} · 2026
        </span>
      </footer>
    </section>
  );
}
