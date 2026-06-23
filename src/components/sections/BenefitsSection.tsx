const benefits = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    title: "Panen Harian",
    description: "Kesegaran maksimal setiap hari",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M15 2v2" />
        <path d="M15 20v2" />
        <path d="M2 15h2" />
        <path d="M2 9h2" />
        <path d="M20 15h2" />
        <path d="M20 9h2" />
        <path d="M9 2v2" />
        <path d="M9 20v2" />
      </svg>
    ),
    title: "Dipantau IoT",
    description: "Kualitas presisi terpantau 24/7",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="M7 12s1.5 2 5 2 5-2 5-2" />
        <path d="M8 8h.01" />
        <path d="M16 8h.01" />
      </svg>
    ),
    title: "Bersih Tanpa Tanah",
    description: "Hidroponik higienis bebas kotoran",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    title: "Untuk Rumah & Bisnis",
    description: "Suplai stabil untuk segala kebutuhan",
  },
];

export default function BenefitsSection() {
  return (
    <section className="max-w-[1280px] mx-auto px-5 md:px-16 mb-[120px] relative z-20">
      <div className="bg-surface rounded-2xl shadow-lg border border-primary/5 p-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {benefits.map((benefit, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center gap-3"
          >
            <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-primary">
              {benefit.icon}
            </div>
            <h3 className="font-semibold text-on-surface">{benefit.title}</h3>
            <p className="text-sm text-on-surface-variant">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
