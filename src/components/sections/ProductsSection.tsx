import Image from "next/image";

const products = [
  {
    name: "Selada Keriting",
    description: "Renyah, segar, cocok untuk salad dan pendamping hidangan utama.",
    price: "Rp 15.000",
    weight: "/ 250g",
    badge: "Best Seller",
    badgeStyle: "bg-secondary-container text-on-surface",
    image: "/images/105eb60e-6a98-4699-bee2-327036627491.png",
  },
  {
    name: "Selada Romaine",
    description: "Tekstur tegas dan rasa sedikit manis, wajib untuk Caesar Salad.",
    price: "Rp 18.000",
    weight: "/ 250g",
    badge: "Fresh",
    badgeStyle: "bg-primary/10 text-primary",
    image: "/images/f5065411-3ced-4fe2-a741-d2267beb3680.png",
  },
  {
    name: "Pakcoy",
    description: "Daun hijau pekat, batang renyah. Sempurna untuk tumisan sehat.",
    price: "Rp 12.000",
    weight: "/ 250g",
    badge: "Premium",
    badgeStyle: "bg-surface-tint text-white",
    image: "/images/81bc27d8-d9b3-41ce-b0f7-1d7f165270fe.png",
  },
  {
    name: "Kale",
    description: "Superfood kaya nutrisi, cocok untuk smoothies atau kripik sehat.",
    price: "Rp 25.000",
    weight: "/ 200g",
    badge: "Healthy",
    badgeStyle: "bg-tertiary-fixed text-on-tertiary-fixed",
    image: "/images/5e2540af-401b-43cc-a0a7-b5603a45947e.png",
  },
  {
    name: "Bayam Hijau",
    description: "Daun lebar nan lembut, kaya zat besi untuk asupan harian keluarga.",
    price: "Rp 10.000",
    weight: "/ 250g",
    badge: "Fresh",
    badgeStyle: "bg-primary/10 text-primary",
    image: "/images/c1d9e9c2-9e8d-4b3d-acbc-a997e975cd99.png",
  },
  {
    name: "Mix Salad Greens",
    description: "Kombinasi berbagai daun selada premium untuk variasi rasa optimal.",
    price: "Rp 20.000",
    weight: "/ 250g",
    badge: "Popular",
    badgeStyle: "bg-outline-variant text-on-surface",
    image: "/images/c1d9e9c2-9e8d-4b3d-acbc-a997e975cd99.png",
  },
];

export default function ProductsSection() {
  return (
    <section
      id="produk"
      className="py-[120px] px-5 md:px-16 max-w-[1280px] mx-auto"
    >
      {/* Section header */}
      <div className="text-center mb-16">
        <h2 className="text-[28px] md:text-[36px] font-[700] leading-[36px] md:leading-[44px] tracking-[-0.01em] text-dark-forest mb-4">
          Produk Sayuran Segar Kami
        </h2>
        <p className="text-[16px] leading-[24px] text-on-surface-variant max-w-2xl mx-auto">
          Dipanen di pagi hari, dikirim langsung ke pintu Anda. Pilih varian
          sayuran hijau premium kami.
        </p>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product, i) => (
          <div
            key={i}
            className="bg-surface rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/20 group translate-y-0 hover:-translate-y-1"
          >
            {/* Image */}
            <div className="relative h-64 overflow-hidden bg-surface-container">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
              />
              <span
                className={`absolute top-4 left-4 ${product.badgeStyle} px-3 py-1 rounded-full text-xs font-bold`}
              >
                {product.badge}
              </span>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-[24px] font-[700] leading-[32px] text-on-surface mb-2">
                {product.name}
              </h3>
              <p className="text-sm text-on-surface-variant mb-4">
                {product.description}
              </p>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-primary">
                  {product.price}{" "}
                  <span className="text-xs text-on-surface-variant font-normal">
                    {product.weight}
                  </span>
                </span>
                <button className="bg-primary-container text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-dark-forest transition-colors">
                  Pesan
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
