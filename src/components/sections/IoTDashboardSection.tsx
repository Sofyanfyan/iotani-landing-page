import Image from "next/image";

export default function IoTDashboardSection() {
  return (
    <section id="teknologi" className="py-[120px] bg-surface relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image with glassmorphic metrics overlay */}
          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/images/90b93e47-93f2-4e34-9aec-472557242ce4.png"
              alt="Farmer monitoring hydroponic system with digital dashboard"
              fill
              className="object-cover"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Glassmorphic Metrics Overlay */}
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              {/* Top right — pH */}
              <div className="flex justify-end">
                <div className="glass-panel p-4 rounded-xl flex items-center gap-4 w-48 shadow-lg">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0d631b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 4v10.54a4 4 0 11-4 0V4a2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-800">pH Level</p>
                    <p className="text-xl font-bold text-primary-container">6.2</p>
                  </div>
                </div>
              </div>

              {/* Bottom row */}
              <div className="flex flex-col gap-4">
                {/* Suhu */}
                <div className="glass-panel p-4 rounded-xl flex items-center gap-4 w-56 shadow-lg self-start">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0d631b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 4v10.54a4 4 0 11-4 0V4a2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-800">Suhu Ruang</p>
                    <p className="text-xl font-bold text-primary-container">27°C</p>
                  </div>
                </div>
                {/* Kelembapan */}
                <div className="glass-panel p-4 rounded-xl flex items-center gap-4 w-64 shadow-lg self-center">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0d631b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-800">Kelembapan</p>
                    <p className="text-xl font-bold text-primary-container">
                      72%{" "}
                      <span className="text-xs text-green-700 font-normal ml-1">
                        (Optimal)
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="flex flex-col gap-8">
            <div>
              <span className="text-primary font-bold text-sm tracking-wider uppercase mb-2 block">
                Smart Farming
              </span>
              <h2 className="text-[28px] md:text-[36px] font-[700] leading-[36px] md:leading-[44px] tracking-[-0.01em] text-dark-forest mb-4">
                Pertanian Cerdas dengan Sentuhan IoT
              </h2>
              <p className="text-[18px] leading-[28px] text-on-surface-variant">
                Kami tidak sekadar menanam, kami merawat dengan presisi data.
                Sistem IoT memastikan setiap tanaman mendapatkan apa yang mereka
                butuhkan, tepat waktu.
              </p>
            </div>

            {/* Feature cards */}
            <div className="flex flex-col gap-6">
              {[
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
                    </svg>
                  ),
                  title: "Monitoring pH & Nutrisi",
                  desc: "Kadar nutrisi cairan dijaga stabil untuk pertumbuhan daun yang optimal.",
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 4v10.54a4 4 0 11-4 0V4a2 2 0 014 0z" />
                    </svg>
                  ),
                  title: "Suhu & Kelembapan Terjaga",
                  desc: "Iklim mikro greenhouse dikontrol ketat menghindari stress pada tanaman.",
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                  ),
                  title: "Data Terukur & Kualitas Konsisten",
                  desc: "Menganalisa data pertumbuhan harian untuk hasil panen yang seragam dan berkualitas tinggi setiap saat.",
                },
              ].map((feature, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-on-surface mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-on-surface-variant">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
