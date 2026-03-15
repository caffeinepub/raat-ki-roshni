import { Badge } from "@/components/ui/badge";
import { Check, Heart, Pencil, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import type { Product } from "../backend.d";
import { useUpdateProduct } from "../hooks/useQueries";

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
  const [editingPrice, setEditingPrice] = useState(false);
  const [priceValue, setPriceValue] = useState(String(product.price));
  const inputRef = useRef<HTMLInputElement>(null);
  const updateProduct = useUpdateProduct();

  useEffect(() => {
    if (editingPrice && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingPrice]);

  function startEdit(e: React.MouseEvent) {
    e.stopPropagation();
    setPriceValue(String(product.price));
    setEditingPrice(true);
  }

  function cancelEdit(e?: React.MouseEvent) {
    e?.stopPropagation();
    setEditingPrice(false);
    setPriceValue(String(product.price));
  }

  async function savePrice(e?: React.MouseEvent) {
    e?.stopPropagation();
    const newPrice = Number(priceValue);
    if (Number.isNaN(newPrice) || newPrice < 0) {
      toast.error("सही प्राइज़ दर्ज करें");
      return;
    }
    try {
      await updateProduct.mutateAsync({ ...product, price: newPrice });
      setEditingPrice(false);
      toast.success(`${product.name} का प्राइज़ अपडेट हो गया ✨`);
    } catch {
      toast.error("प्राइज़ अपडेट नहीं हो सका, फिर कोशिश करें");
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") savePrice();
    if (e.key === "Escape") cancelEdit();
  }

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
          <div className="flex-1">
            <button
              type="button"
              className="w-full text-left"
              onClick={() => onClick(product)}
            >
              <h3 className="font-display text-foreground text-base font-semibold leading-tight mb-1">
                {product.name}
              </h3>
              <p className="text-muted-foreground text-xs font-body line-clamp-1 mb-2">
                ✨ {product.benefit}
              </p>
            </button>

            {/* Price row with inline edit */}
            <div className="flex items-center gap-1.5 mt-1">
              <AnimatePresence mode="wait" initial={false}>
                {editingPrice ? (
                  <motion.div
                    key="editing"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="flex items-center gap-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-primary font-semibold text-lg">
                      ₹
                    </span>
                    <input
                      ref={inputRef}
                      data-ocid={`products.input.${index}`}
                      type="number"
                      min="0"
                      value={priceValue}
                      onChange={(e) => setPriceValue(e.target.value)}
                      onKeyDown={handleKeyDown}
                      className="w-24 bg-background/60 border border-primary/50 rounded-md px-2 py-0.5 text-primary font-semibold text-base focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <button
                      type="button"
                      data-ocid={`products.save_button.${index}`}
                      onClick={savePrice}
                      disabled={updateProduct.isPending}
                      className="p-1 rounded-full bg-primary/20 hover:bg-primary/40 text-primary transition-colors disabled:opacity-50"
                      aria-label="Save price"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      data-ocid={`products.cancel_button.${index}`}
                      onClick={cancelEdit}
                      className="p-1 rounded-full bg-muted/40 hover:bg-muted/70 text-muted-foreground transition-colors"
                      aria-label="Cancel edit"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="display"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex items-center gap-1.5"
                  >
                    <span className="text-primary font-body font-semibold text-lg">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                    <button
                      type="button"
                      data-ocid={`products.edit_button.${index}`}
                      onClick={startEdit}
                      className="p-1 rounded-full opacity-0 group-hover:opacity-100 hover:bg-primary/20 text-muted-foreground hover:text-primary transition-all duration-200 focus:opacity-100"
                      aria-label={`Edit price of ${product.name}`}
                    >
                      <Pencil className="w-3 h-3" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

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
