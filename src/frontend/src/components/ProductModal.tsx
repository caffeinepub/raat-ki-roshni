import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Heart, Sparkles, X } from "lucide-react";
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

interface ProductModalProps {
  product: Product | null;
  open: boolean;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (productId: bigint) => void;
}

export function ProductModal({
  product,
  open,
  isFavorite,
  onClose,
  onToggleFavorite,
}: ProductModalProps) {
  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        data-ocid="product.detail_modal"
        className="max-w-lg bg-card border-border p-0 overflow-hidden rounded-2xl"
      >
        <div className="relative">
          <img
            src={getProductImage(product.category)}
            alt={product.name}
            className="w-full h-56 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
          <button
            type="button"
            onClick={onClose}
            data-ocid="product.close_button"
            className="absolute top-4 right-4 p-2 rounded-full bg-card/60 backdrop-blur-sm text-foreground hover:bg-card transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <Badge className="absolute top-4 left-4 bg-primary/20 text-primary border-primary/30">
            {product.category}
          </Badge>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between">
            <h2 className="font-display text-2xl text-foreground font-semibold leading-tight flex-1">
              {product.name}
            </h2>
            <p className="text-primary font-body font-bold text-2xl ml-4">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="font-body">{product.benefit}</span>
          </div>

          <p className="font-body text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          <Button
            onClick={() => onToggleFavorite(product.id)}
            variant={isFavorite ? "outline" : "default"}
            className={`w-full gap-2 font-body ${
              isFavorite
                ? "border-red-400/50 text-red-400 hover:bg-red-400/10"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? "fill-red-400" : ""}`} />
            {isFavorite ? "पसंदीदा से हटाएं" : "पसंदीदा में जोड़ें"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
