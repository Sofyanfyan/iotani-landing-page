import Container from "../ui/Container";
import ProcessStep from "../ui/ProcessStep";

const steps = [
  {
    title: "Penyemaian Benih",
    description:
      "Benih premium diseleksi dan disemai di nursery terkontrol dengan pencahayaan LED dan suhu optimal.",
  },
  {
    title: "Transplantasi ke Sistem Hidroponik",
    description:
      "Bibit dipindahkan ke sistem NFT/DWC dengan larutan nutrisi yang sudah dikalibrasi oleh sensor IoT.",
  },
  {
    title: "Monitoring & Perawatan",
    description:
      "Sensor IoT memantau pH, EC, suhu, dan kelembaban 24/7. Sistem otomatis menyesuaikan nutrisi dan penyiraman.",
  },
  {
    title: "Quality Check",
    description:
      "Setiap batch diuji kualitasnya sebelum panen. Hanya sayuran yang memenuhi standar premium yang dikirim ke pelanggan.",
  },
  {
    title: "Panen & Pengiriman",
    description:
      "Dipanen di hari yang sama dengan pengiriman. Rantai dingin menjaga kesegaran dari greenhouse ke meja makan Anda.",
  },
];

export default function ProcessSection() {
  return (
    <section id="proses" className="section-gap bg-background-mint">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left content */}
          <div className="lg:sticky lg:top-28">
            <span className="text-label-sm text-primary-container uppercase tracking-wider mb-3 block">
              Proses Kami
            </span>
            <h2 className="text-headline-lg text-on-surface mb-6">
              Dari Benih hingga Meja Makan
            </h2>
            <p className="text-body-lg text-on-surface-variant mb-8">
              Setiap langkah dipantau oleh teknologi IoT untuk memastikan
              kualitas tertinggi. Transparansi penuh dari greenhouse ke piring
              Anda.
            </p>
            <div className="bg-surface-container-lowest rounded-xl p-6 border border-primary/8">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="font-heading text-2xl font-bold text-primary-container">
                    7-14
                  </div>
                  <div className="text-xs text-muted-slate mt-1">
                    Hari Panen
                  </div>
                </div>
                <div>
                  <div className="font-heading text-2xl font-bold text-primary-container">
                    99%
                  </div>
                  <div className="text-xs text-muted-slate mt-1">
                    Survival Rate
                  </div>
                </div>
                <div>
                  <div className="font-heading text-2xl font-bold text-primary-container">
                    24/7
                  </div>
                  <div className="text-xs text-muted-slate mt-1">
                    IoT Monitoring
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Steps */}
          <div>
            {steps.map((step, i) => (
              <ProcessStep
                key={i}
                number={i + 1}
                title={step.title}
                description={step.description}
                isLast={i === steps.length - 1}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
