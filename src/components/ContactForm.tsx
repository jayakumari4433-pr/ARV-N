"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="card flex items-center gap-3 p-6">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#5f6657] text-white">
          <Check width={20} height={20} />
        </span>
        <div>
          <p className="font-semibold">Message sent</p>
          <p className="text-sm text-fg-muted">Thanks for reaching out — we'll reply within one business day.</p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="card grid gap-4 p-6 sm:grid-cols-2"
    >
      <Field label="Name" placeholder="Jane Doe" required />
      <Field label="Email" type="email" placeholder="jane@email.com" required />
      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-sm font-semibold">Message</span>
        <textarea
          required
          rows={4}
          placeholder="How can we help?"
          className="w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-ring/40"
        />
      </label>
      <button
        type="submit"
        className="btn-brand rounded-lg py-3 text-sm font-semibold uppercase tracking-[0.12em] transition hover:brightness-110 sm:col-span-2"
      >
        Send message
      </button>
    </form>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label>
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      <input
        {...props}
        className="w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-ring/40"
      />
    </label>
  );
}
