import Image from "next/image";

export default function FooterSection() {
  return (
    <footer
      id="kontak"
      className="bg-surface-container-low border-t border-outline-variant pt-16 pb-8 px-5 md:px-16"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {/* Brand */}
        <div className="md:col-span-1">
          <Image
            src="/images/logo.png"
            alt="IOTANI Logo"
            width={48}
            height={48}
            className="h-12 mb-4 object-contain"
          />
          <p className="text-sm text-on-surface-variant mb-6">
            Modernizing agriculture through intelligence. Menyediakan sayuran
            hidroponik segar berkualitas premium untuk keluarga dan bisnis Anda.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-dark-forest mb-4">Quick Links</h4>
          <ul className="space-y-3">
            {["Beranda", "Produk Kami", "Teknologi IoT", "Tentang Kami"].map(
              (link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-on-surface-variant hover:text-secondary transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Service Area */}
        <div>
          <h4 className="font-bold text-dark-forest mb-4">Service Area</h4>
          <ul className="space-y-3">
            <li className="text-sm text-on-surface-variant flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Jakarta Selatan
            </li>
            <li className="text-sm text-on-surface-variant flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Jakarta Pusat
            </li>
            <li className="text-sm text-on-surface-variant flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Tangerang Selatan
            </li>
            <li className="text-sm text-on-surface-variant flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
              *Area lain konfirmasi via WA
            </li>
          </ul>
        </div>

        {/* Hubungi Kami */}
        <div>
          <h4 className="font-bold text-dark-forest mb-4">Hubungi Kami</h4>
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-primary-container text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-dark-forest transition-colors mb-4"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.37 0-4.567-.814-6.3-2.18l-.44-.352-3.242 1.087 1.087-3.242-.352-.44A9.965 9.965 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
            </svg>
            WhatsApp Admin
          </a>
          <div className="flex gap-4 mt-4">
            <a className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary/20 transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </a>
            <a className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary/20 transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 7l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-[1280px] mx-auto border-t border-outline-variant/30 pt-8 text-center md:text-left">
        <p className="text-sm text-on-surface-variant">
          © 2024 IOTANI Hydroponic Farm. Modernizing agriculture through
          intelligence.
        </p>
      </div>
    </footer>
  );
}
