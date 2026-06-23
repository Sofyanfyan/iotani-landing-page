import Container from "../ui/Container";
import Button from "../ui/Button";

export default function CTASection() {
  return (
    <section id="kontak" className="section-bg bg-surface">
      <Container>
        <div className="relative rounded-2xl bg-gradient-to-br from-primary-container via-primary to-dark-forest overflow-hidden">
          {/* Decorative */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-lime-accent/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-fresh-green/10 blur-3xl" />
          </div>

          <div className="relative z-10 px-6 py-16 md:px-12 md:py-20 text-center max-w-2xl mx-auto">
            <span className="text-label-sm text-lime-accent uppercase tracking-wider mb-4 block">
              Mulai Sekarang
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight">
              Wujudkan Pertanian Cerdas di Rumah Anda
            </h2>
            <p className="text-body-lg text-white/80 mb-8 max-w-md mx-auto">
              Dapatkan paket starter hidroponik dengan monitoring IoT. Konsultasi
              gratis dengan tim ahli pertanian kami.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Button variant="secondary" className="px-8 py-4 text-base">
                Konsultasi Gratis
              </Button>
              <Button
                variant="ghost"
                className="px-8 py-4 text-base border-white/30 text-white hover:bg-white/10 hover:text-white"
              >
                Lihat Paket
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
