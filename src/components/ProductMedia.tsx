import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import ProductImage from "./ProductImage";

export default function ProductMedia({
  product,
  className,
  imageUrl,
}: {
  product: Pick<Product, "gradient" | "brand" | "name">;
  className?: string;
  imageUrl?: string;
}) {
  const [from, to] = product.gradient;
  return (
    <div
      className={cn("group/media relative overflow-hidden", className)}
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      {/* refined monogram fallback (shown until the photo loads) */}
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-serif text-sm uppercase tracking-[0.4em] text-white/35">ARVÉN</span>
      </div>

      {imageUrl && <ProductImage src={imageUrl} alt={product.name} />}

      {/* subtle scrim for a legible fabric label on photos */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
      <span className="absolute bottom-2.5 left-3 z-10 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90">
        {product.brand}
      </span>
    </div>
  );
}
