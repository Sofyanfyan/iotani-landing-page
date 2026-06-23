interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  badge?: string;
  imageSrc?: string;
  className?: string;
}

export default function ProductCard({
  name,
  description,
  price,
  badge,
  imageSrc,
  className = "",
}: ProductCardProps) {
  return (
    <div
      className={`group bg-surface-container-lowest rounded-xl border border-primary/8 shadow-[0_2px_12px_rgba(13,99,27,0.08)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(13,99,27,0.15)] ${className}`}
    >
      <div className="relative aspect-[4/3] bg-background-mint overflow-hidden">
        {imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageSrc}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">
            🥬
          </div>
        )}
        {badge && (
          <span className="absolute top-3 left-3 bg-lime-accent text-inverse-surface text-xs font-bold px-3 py-1 rounded-full">
            {badge}
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-heading text-lg font-bold text-on-surface mb-1">
          {name}
        </h3>
        <p className="text-body-md text-on-surface-variant mb-3">{description}</p>
        <div className="flex items-center justify-between">
          <span className="font-heading text-xl font-bold text-primary-container">
            {price}
          </span>
          <button className="text-sm font-semibold text-primary-container hover:text-primary transition-colors">
            Pesan →
          </button>
        </div>
      </div>
    </div>
  );
}
