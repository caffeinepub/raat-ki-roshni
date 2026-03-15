import { Badge } from "@/components/ui/badge";
import { Heart } from "lucide-react";
import { motion } from "motion/react";
import type { Product } from "../backend.d";

const categoryImageMap: Record<string, string> = {
  "Lip Color": "/assets/generated/product-lipstick.dim_400x400.jpg",
  "Eye Shadow": "/assets/generated/product-eyeshadow.dim_400x400.jpg",
  Foundation: "/assets/generated/product-foundation.dim_400x400.jpg",
};

function getProductImage(category: string): string {
  return (
    categoryImageMap[category] ??
    "/assets/generated/product-highlighter.dim_400x400.jpg"
  );
}

interface ProductCardProps {
  product: Product;
  index: number;
  isFavorite: boolean;
  onToggleFavorite: (productId: bigint) => void;
  onClick: (product: Product) => void;
}

export function ProductCard({
  product,
  index,
  isFavorite,
  onToggleFavorite,
  onClick,
}: ProductCardProps) {
  return (
    <motion.div
      data-ocid={`products.item.${index}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative bg-card rounded-2xl overflow-hidden card-glow cursor-pointer border border-border hover:border-primary/40 transition-all duration-300"
    >
      <button
        type="button"
        className="relative overflow-hidden aspect-square w-full block"
        onClick={() => onClick(product)}
        aria-label={`View ${product.name}`}
      >
        <img
          src={getProductImage(product.category)}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
        <Badge className="absolute top-3 left-3 bg-primary/20 text-primary border-primary/30 text-xs font-body">
          {product.category}
        </Badge>
      </button>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            className="flex-1 text-left"
            onClick={() => onClick(product)}
          >
            <h3 className="font-display text-foreground text-base font-semibold leading-tight mb-1">
              {product.name}
            </h3>
            <p className="text-muted-foreground text-xs font-body line-clamp-1 mb-2">
              ✨ {product.benefit}
            </p>
            <p className="text-primary font-body font-semibold text-lg">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
          </button>
          <button
            type="button"
            data-ocid={`product.favorite_toggle.${index}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(product.id);
            }}
            className="mt-1 p-2 rounded-full transition-all duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label={
              isFavorite ? "Remove from favorites" : "Add to favorites"
            }
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                isFavorite
                  ? "fill-red-400 text-red-400"
                  : "text-muted-foreground hover:text-red-400"
              }`}
            />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
