import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="pt-32 pb-20 px-5 md:px-16 max-w-[1280px] mx-auto overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left content — 5 columns */}
        <div className="md:col-span-5 flex flex-col gap-8 z-10 relative">
          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-2">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
              Fresh Harvest
            </span>
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
              IoT Monitoring
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-[28px] md:text-[48px] font-[800] leading-[36px] md:leading-[56px] tracking-[-0.02em] text-dark-forest">
            Sayuran Hidroponik Segar,
            <br />
            <span className="text-primary-container">
              Dipantau Teknologi IoT Setiap Hari
            </span>
          </h1>

          {/* Description */}
          <p className="text-[18px] leading-[28px] text-on-surface-variant max-w-lg">
            Nikmati kesegaran maksimal dari sayuran hidroponik yang ditanam
            tanpa tanah, dirawat secara presisi dengan teknologi IoT untuk
            kualitas dan kebersihan terjamin, langsung dari greenhouse kami ke
            meja makan Anda.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <button className="bg-primary-container text-white px-8 py-4 rounded-lg text-sm font-semibold hover:bg-dark-forest transition-colors inline-flex items-center justify-center gap-2 shadow-md">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.37 0-4.567-.814-6.3-2.18l-.44-.352-3.242 1.087 1.087-3.242-.352-.44A9.965 9.965 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
              </svg>
              Pesan via WhatsApp
            </button>
            <button className="bg-transparent border-2 border-primary-container text-primary-container px-8 py-4 rounded-lg text-sm font-semibold hover:bg-primary/5 transition-colors inline-flex items-center justify-center gap-2">
              Lihat Produk
            </button>
          </div>

          {/* Bottom badges */}
          <div className="flex gap-4 mt-4 opacity-80">
            <span className="flex items-center gap-1 text-sm font-medium">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Tanpa Tanah
            </span>
            <span className="flex items-center gap-1 text-sm font-medium">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Siap Kirim
            </span>
          </div>
        </div>

        {/* Right — Image — 7 columns */}
        <div className="md:col-span-7 relative mt-10 md:mt-0">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[500px] w-full">
            <Image
              src="/images/4f100537-c085-4394-8ed7-947965e98ef3.png"
              alt="Owner harvesting fresh lettuce with IoT sensors visible"
              fill
              priority
              className="object-cover"
            />
            {/* Floating IoT — top right */}
            <div className="absolute top-6 right-6 iot-card p-3 rounded-lg flex items-center gap-3">
              <div className="bg-primary/20 p-2 rounded-full text-primary">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-on-surface-variant font-medium">
                  Nutrisi Air
                </p>
                <p className="text-sm font-bold text-dark-forest">Optimal</p>
              </div>
            </div>
            {/* Floating IoT — bottom left */}
            <div className="absolute bottom-6 left-6 iot-card p-3 rounded-lg flex items-center gap-3">
              <div className="bg-primary/20 p-2 rounded-full text-primary">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 4v10.54a4 4 0 11-4 0V4a2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-on-surface-variant font-medium">
                  Suhu Ruang
                </p>
                <p className="text-sm font-bold text-dark-forest">24°C</p>
              </div>
            </div>
          </div>
          {/* Decorative blur */}
          <div className="absolute -z-10 -top-10 -right-10 w-64 h-64 bg-secondary-container/30 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  );
}
