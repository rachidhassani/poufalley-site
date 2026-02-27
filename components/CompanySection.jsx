export default function CompanySection() {
  const items = [
    { title: "Boutique Hotels", desc: "Hospitality-ready poufs, consistent delivery." },
    { title: "Interior Designers", desc: "Samples, custom specs, project timelines." },
    { title: "Home Decor Retailers", desc: "Reliable production & repeatable quality." },
    { title: "Hospitality Buyers", desc: "Bulk orders with QC photo proof packs." },
  ];

  return (
    <section className="py-10 bg-zinc-100">
      <div className="container">
        <p className="text-center text-sm font-medium tracking-wide text-gray-600">
          Built for teams that need consistency
        </p>

        <div className="grid gap-4 mt-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div
              key={it.title}
              className="p-5 bg-white border border-gray-200 rounded-2xl shadow-sm"
            >
              <p className="text-sm font-semibold text-gray-900">{it.title}</p>
              <p className="mt-1 text-sm text-gray-600">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
