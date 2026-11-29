"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { services } from "@/lib/content";

// Field styling copied from the Quote Request form on photo.ptdesign.net.
const field =
  "w-full rounded-none border border-[rgba(99,115,129,0.21)] bg-[rgba(99,115,129,0.1)] px-4 text-[15px] text-[#637381] placeholder:text-[#637381] outline-none focus:border-[#637381]";
const input = `${field} h-[54px]`;
const select = `${field} h-[54px] appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M0 0h12L6 8z' fill='%23637381'/%3E%3C/svg%3E")] bg-[length:12px_8px] bg-[position:right_16px_center] bg-no-repeat pr-10 uppercase`;

// No backend yet: the form opens the visitor's email app with the details filled in.
export default function QuoteForm() {
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!site.email) {
      setError("The email address hasn't been added to the site yet.");
      return;
    }
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const body = [
      `Name: ${get("firstName")} ${get("lastName")}`,
      `Company: ${get("company")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone")}`,
      `Project type: ${get("type")}`,
      `Location / address: ${get("location")}`,
      `Files needed: ${get("files")}`,
      `One-time or repeat: ${get("frequency")}`,
      `Timing: ${get("timing")}`,
      "",
      get("description"),
    ].join("\n");
    const subject = `Drone quote request: ${get("type")} – ${get("location")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <input name="firstName" required autoComplete="given-name" placeholder="First Name" aria-label="First name" className={input} />
        <input name="lastName" required autoComplete="family-name" placeholder="Last Name" aria-label="Last name" className={input} />
        <input name="email" type="email" required autoComplete="email" placeholder="E-mail Address" aria-label="Email address" className={input} />
        <input name="phone" type="tel" autoComplete="tel" placeholder="Phone" aria-label="Phone" className={input} />
        <input name="company" autoComplete="organization" placeholder="Company" aria-label="Company" className={`${input} uppercase placeholder:uppercase`} />
        <select name="files" aria-label="Files you need" className={select} defaultValue="">
          <option value="" disabled>
            Files needed
          </option>
          <option>Photos only</option>
          <option>Video only</option>
          <option>Photos and video</option>
          <option>Not sure yet</option>
        </select>
      </div>

      <select name="type" required aria-label="Project type" className={select} defaultValue="">
        <option value="" disabled>
          Project type:
        </option>
        {services.map((s) => (
          <option key={s.slug}>{s.title}</option>
        ))}
        <option>Something else</option>
      </select>

      <input name="location" required placeholder="Project address or location" aria-label="Project address or location" className={input} />

      <div className="grid gap-5 sm:grid-cols-2">
        <select name="frequency" aria-label="One-time or repeat" className={select} defaultValue="">
          <option value="" disabled>
            One-time or repeat
          </option>
          <option>One-time shoot</option>
          <option>Every two weeks</option>
          <option>Once a month</option>
          <option>Not sure yet</option>
        </select>
        <input name="timing" placeholder="Target date or deadline" aria-label="Target date or deadline" className={input} />
      </div>

      <textarea
        name="description"
        required
        placeholder="Message"
        aria-label="Tell me about the project"
        className={`${field} h-[174px] resize-y py-4`}
      />

      {error && (
        <p role="alert" className="text-sm font-semibold text-red">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="h-[58px] w-full rounded-none bg-[#252930] text-[13px] font-bold uppercase tracking-[1.3px] text-white transition-colors hover:bg-black"
        style={{ fontFamily: "var(--font-karla), Arial, sans-serif" }}
      >
        Submit
      </button>
      <p className="text-xs text-[#727982]">Submitting opens your email app with your details filled in.</p>
    </form>
  );
}
