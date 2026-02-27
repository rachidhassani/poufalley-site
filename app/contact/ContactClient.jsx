"use client";

import { useMemo, useState } from "react";

export default function ContactClient() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    role: "",
    email: "",
    phone: "",
    buyerType: "Hotel",
    quantity: "10–25",
    size: '24" Square',
    colors: "",
    deadline: "",
    zip: "",
    notes: "",
  });

  const mailto = useMemo(() => {
    const to = "sales@poufalley.com";
    const subject = encodeURIComponent(
      `PoufAlley — Quote Request${form.company ? ` (${form.company})` : ""}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}
Company: ${form.company}
Role: ${form.role}
Email: ${form.email}
Phone: ${form.phone}

Buyer Type: ${form.buyerType}
Quantity: ${form.quantity}
Preferred Size: ${form.size}
Colors: ${form.colors}
Deadline: ${form.deadline}
Delivery ZIP: ${form.zip}

Notes:
${form.notes}
`
    );

    return `mailto:${to}?subject=${subject}&body=${body}`;
  }, [form]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const isReady =
    form.name.trim() &&
    form.email.trim() &&
    form.quantity.trim() &&
    form.size.trim() &&
    form.zip.trim();

  return (
    <main className="bg-zinc-50">
      <section className="container py-16">
        <p className="tracking-widest text-gray-700">REQUEST A QUOTE</p>
        <h1 className="mt-3 text-3xl font-extrabold text-gray-900 lg:text-5xl">
          Tell me what you need — I’ll reply within 24–48 hours
        </h1>
        <p className="mt-4 max-w-2xl text-gray-600">
          Share the basics and I’ll confirm availability, lead time, and next
          steps (including sample recommendations for first-time buyers).
        </p>

        <div className="grid gap-6 mt-10 lg:grid-cols-2">
          {/* Form */}
          <div className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name *" name="name" value={form.name} onChange={onChange} />
              <Field label="Company" name="company" value={form.company} onChange={onChange} />
              <Field label="Role" name="role" value={form.role} onChange={onChange} />
              <Field label="Email *" name="email" value={form.email} onChange={onChange} type="email" />
              <Field label="Phone" name="phone" value={form.phone} onChange={onChange} />

              <Select
                label="Buyer Type"
                name="buyerType"
                value={form.buyerType}
                onChange={onChange}
                options={["Hotel", "Interior Designer", "Retailer", "Other"]}
              />
              <Select
                label="Quantity *"
                name="quantity"
                value={form.quantity}
                onChange={onChange}
                options={["1–10", "10–25", "25–50", "50+"]}
              />
              <Select
                label='Preferred Size *'
                name="size"
                value={form.size}
                onChange={onChange}
                options={['20" Square', '24" Square', '24" Round', "Custom"]}
              />
              <Field label="Colors / finishes" name="colors" value={form.colors} onChange={onChange} />
              <Field
                label="Deadline"
                name="deadline"
                value={form.deadline}
                onChange={onChange}
                placeholder="e.g., 2026-04-15"
              />
              <Field label="Delivery ZIP *" name="zip" value={form.zip} onChange={onChange} />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700">
                Notes / links
              </label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={onChange}
                rows={5}
                className="w-full px-3 py-2 mt-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900"
                placeholder="Any specs, links, or inspiration…"
              />
            </div>

            <a
              href={isReady ? mailto : undefined}
              aria-disabled={!isReady}
              className={`inline-flex items-center justify-center w-full px-6 py-3 mt-6 text-sm font-medium text-white rounded-full shadow-lg ring-offset-2 ${
                isReady
                  ? "bg-gray-950 hover:bg-gray-800 hover:ring-2 hover:ring-gray-950"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              Email Quote Request
            </a>

            <p className="mt-3 text-xs text-gray-500">
              This opens your email client and pre-fills the request to{" "}
              <span className="font-medium">sales@poufalley.com</span>. Fields
              marked * are required.
            </p>
          </div>

          {/* Trust panel */}
          <div className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">
              What you can expect
            </h2>
            <ul className="mt-3 space-y-2 text-gray-600">
              <li>• Clear quote + lead time</li>
              <li>• Workshop confirmation (capacity + materials)</li>
              <li>• QC photo pack before shipping</li>
              <li>• Shipping coordination + tracking updates</li>
            </ul>

            <div className="mt-6 p-4 bg-zinc-50 rounded-xl border border-gray-200">
              <p className="text-sm font-medium text-gray-900">Quality promise</p>
              <p className="mt-1 text-sm text-gray-600">
                Odor-free leather, consistent stitching, and firm pre-stuffed fill —
                verified before shipment.
              </p>
            </div>

            <div className="mt-6">
              <p className="text-sm text-gray-600">
                Prefer a quick call first? Email{" "}
                <span className="font-medium">sales@poufalley.com</span> and ask for a
                15-minute sourcing call.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({ label, name, value, onChange, type = "text", placeholder }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-3 py-2 mt-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900"
      />
    </div>
  );
}

function Select({ label, name, value, onChange, options }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2 mt-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}