import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ChevronDown, Heart, Mail, Moon, Sparkles, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import type { Product } from "./backend.d";
import { ProductCard } from "./components/ProductCard";
import { ProductModal } from "./components/ProductModal";
import {
  useAddFavorite,
  useGetAllProducts,
  useGetFavorites,
  useRemoveFavorite,
  useSeedProducts,
  useSubmitInquiry,
} from "./hooks/useQueries";

const queryClient = new QueryClient();

function AppInner() {
  const [activeTab, setActiveTab] = useState("products");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [seeded, setSeeded] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [inquirySuccess, setInquirySuccess] = useState(false);

  const productsRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const { data: products = [], isLoading: productsLoading } =
    useGetAllProducts();
  const { data: favorites = [] } = useGetFavorites();
  const { mutate: seedProducts } = useSeedProducts();
  const { mutate: addFavorite } = useAddFavorite();
  const { mutate: removeFavorite } = useRemoveFavorite();
  const {
    mutate: submitInquiry,
    isPending: isSubmitting,
    isError: isInquiryError,
  } = useSubmitInquiry();

  useEffect(() => {
    if (!seeded && !productsLoading && products.length === 0) {
      setSeeded(true);
      seedProducts();
    }
  }, [products, productsLoading, seeded, seedProducts]);

  const favoriteIds = new Set(favorites.map((f) => f.id.toString()));

  function handleToggleFavorite(productId: bigint) {
    if (favoriteIds.has(productId.toString())) {
      removeFavorite(productId);
    } else {
      addFavorite(productId);
    }
  }

  function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    submitInquiry(inquiryForm, {
      onSuccess: () => {
        setInquirySuccess(true);
        setInquiryForm({ name: "", email: "", message: "" });
        toast.success("आपका संदेश मिल गया! हम जल्द संपर्क करेंगे।");
      },
      onError: () => {
        toast.error("कुछ गलत हो गया। Please try again.");
      },
    });
  }

  function scrollTo(ref: React.RefObject<HTMLDivElement | null>) {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 backdrop-blur-xl bg-background/80">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Moon className="w-5 h-5 text-primary" />
            <span className="font-display text-lg text-foreground font-semibold tracking-wide">
              Raat Ki Roshni
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <button
              type="button"
              data-ocid="nav.shop_link"
              onClick={() => scrollTo(productsRef)}
              className="text-sm font-body text-muted-foreground hover:text-primary transition-colors"
            >
              Shop / दुकान
            </button>
            <button
              type="button"
              data-ocid="nav.about_link"
              onClick={() => scrollTo(aboutRef)}
              className="text-sm font-body text-muted-foreground hover:text-primary transition-colors"
            >
              About / हमारे बारे में
            </button>
            <button
              type="button"
              data-ocid="nav.contact_link"
              onClick={() => scrollTo(contactRef)}
              className="text-sm font-body text-muted-foreground hover:text-primary transition-colors"
            >
              Contact / संपर्क
            </button>
            <button
              type="button"
              data-ocid="nav.favorites_tab"
              onClick={() => {
                setActiveTab("favorites");
                scrollTo(productsRef);
              }}
              className="flex items-center gap-1.5 text-sm font-body text-muted-foreground hover:text-primary transition-colors"
            >
              <Heart className="w-4 h-4" />
              Favorites
              {favorites.length > 0 && (
                <span className="bg-primary text-primary-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-banner.dim_1200x500.jpg"
            alt="Raat Ki Roshni hero"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        </div>

        {/* Stars */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <Star
              // biome-ignore lint/suspicious/noArrayIndexKey: decorative stars
              key={i}
              className="absolute text-primary/30 fill-primary/20"
              style={{
                width: `${(i % 3) * 3 + 4}px`,
                top: `${(i * 13) % 80}%`,
                left: `${(i * 17) % 100}%`,
                animationDelay: `${(i % 3) * 0.5}s`,
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative text-center px-4 max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-primary font-body text-sm tracking-[0.3em] uppercase">
              Luxury Night Beauty
            </span>
            <Sparkles className="w-5 h-5 text-primary" />
          </motion.div>

          <h1 className="font-display text-5xl md:text-7xl font-bold mb-3 leading-tight">
            <span className="gold-shimmer">Raat Ki Roshni</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-display text-xl md:text-2xl text-muted-foreground italic mb-2"
          >
            रात की खूबसूरती, दिल का सुकून
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="font-body text-muted-foreground mb-8 text-sm"
          >
            Beauty of the Night, Peace of the Heart
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <Button
              data-ocid="hero.primary_button"
              size="lg"
              onClick={() => scrollTo(productsRef)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold px-8 py-6 text-base rounded-full shadow-gold transition-all duration-300 hover:scale-105"
            >
              अभी देखें · Shop Now
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        >
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </motion.div>
      </section>

      {/* Products + Favorites */}
      <section ref={productsRef} className="py-16 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-2">
              <span className="gold-shimmer">हमारे उत्पाद</span>
            </h2>
            <p className="font-body text-muted-foreground">
              Our Night Beauty Collection
            </p>
          </motion.div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-8 bg-secondary/50 border border-border">
              <TabsTrigger
                value="products"
                data-ocid="products.tab"
                className="font-body data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                All Products · सभी
              </TabsTrigger>
              <TabsTrigger
                value="favorites"
                data-ocid="nav.favorites_tab"
                className="font-body data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <Heart className="w-4 h-4 mr-1" />
                Favorites · पसंदीदा
                {favorites.length > 0 && (
                  <Badge className="ml-2 bg-primary/20 text-primary text-xs">
                    {favorites.length}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="products">
              {productsLoading ? (
                <div
                  data-ocid="products.loading_state"
                  className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                >
                  {[...Array(8)].map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
                    <div key={i} className="rounded-2xl overflow-hidden">
                      <Skeleton className="aspect-square w-full" />
                      <div className="p-4 space-y-2">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-3 w-1/2" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  data-ocid="products.list"
                  className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                >
                  {products.map((product, i) => (
                    <ProductCard
                      key={product.id.toString()}
                      product={product}
                      index={i + 1}
                      isFavorite={favoriteIds.has(product.id.toString())}
                      onToggleFavorite={handleToggleFavorite}
                      onClick={setSelectedProduct}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="favorites">
              {favorites.length === 0 ? (
                <motion.div
                  data-ocid="favorites.empty_state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20"
                >
                  <Heart className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="font-display text-xl text-muted-foreground mb-2">
                    अभी कोई पसंदीदा नहीं
                  </p>
                  <p className="font-body text-sm text-muted-foreground">
                    No favorites yet — add products you love!
                  </p>
                </motion.div>
              ) : (
                <div
                  data-ocid="favorites.list"
                  className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                >
                  {favorites.map((product, i) => (
                    <ProductCard
                      key={product.id.toString()}
                      product={product}
                      index={i + 1}
                      isFavorite={true}
                      onToggleFavorite={handleToggleFavorite}
                      onClick={setSelectedProduct}
                    />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* About */}
      <section ref={aboutRef} className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 via-transparent to-secondary/20" />
        <div className="container mx-auto max-w-4xl relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px flex-1 bg-border" />
              <Moon className="w-6 h-6 text-primary" />
              <div className="h-px flex-1 bg-border" />
            </div>

            <h2 className="font-display text-3xl md:text-5xl font-semibold mb-4">
              <span className="gold-shimmer">हर रात, एक नया रूप</span>
            </h2>
            <p className="font-body text-sm text-muted-foreground mb-8">
              Every Night, a New Look
            </p>

            <div className="grid md:grid-cols-2 gap-8 text-left">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-card rounded-2xl p-6 border border-border"
              >
                <Sparkles className="w-6 h-6 text-primary mb-3" />
                <h3 className="font-display text-xl font-semibold mb-3 text-foreground">
                  हमारी कहानी
                </h3>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Raat Ki Roshni was born from a simple dream — to help every
                  woman feel beautiful, calm, and confident as the night falls.
                  Our formulas are crafted with soothing botanicals and moonlit
                  minerals that nourish skin while you sleep.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-card rounded-2xl p-6 border border-border"
              >
                <Moon className="w-6 h-6 text-primary mb-3" />
                <h3 className="font-display text-xl font-semibold mb-3 text-foreground">
                  रात का सुकून
                </h3>
                <p className="font-body text-muted-foreground leading-relaxed">
                  जब रात आती है, तब असली सुंदरता जागती है। Our nighttime makeup
                  collection is designed to give you peace and glow — gentle on
                  skin, luxurious in feel, perfect for those quiet, magical
                  moments before sleep.
                </p>
              </motion.div>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-6">
              {[
                { label: "सुकून", sub: "Soothing Formulas" },
                { label: "100% Cruelty-Free", sub: "जानवरों के प्रति दया" },
                { label: "Night-Tested", sub: "रात में आज़माया" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <p className="font-display text-lg font-semibold text-primary">
                    {item.label}
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    {item.sub}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section ref={contactRef} className="py-20 px-4">
        <div className="container mx-auto max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <Mail className="w-8 h-8 text-primary mx-auto mb-3" />
            <h2 className="font-display text-3xl font-semibold mb-2">
              <span className="gold-shimmer">संपर्क करें</span>
            </h2>
            <p className="font-body text-muted-foreground">
              Get in Touch · हमसे बात करें
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            {inquirySuccess ? (
              <motion.div
                data-ocid="inquiry.success_state"
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12 bg-card rounded-2xl border border-primary/30"
              >
                <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-display text-2xl font-semibold text-foreground mb-2">
                  शुक्रिया!
                </h3>
                <p className="font-body text-muted-foreground mb-4">
                  आपका संदेश मिल गया। हम जल्द संपर्क करेंगे।
                </p>
                <Button
                  variant="outline"
                  className="border-primary/40 text-primary hover:bg-primary/10"
                  onClick={() => setInquirySuccess(false)}
                >
                  फिर से भेजें · Send Another
                </Button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleInquirySubmit}
                className="bg-card rounded-2xl border border-border p-6 space-y-4"
              >
                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-name"
                    className="font-body text-sm text-muted-foreground"
                  >
                    नाम · Name
                  </label>
                  <Input
                    id="inquiry-name"
                    data-ocid="inquiry.input"
                    value={inquiryForm.name}
                    onChange={(e) =>
                      setInquiryForm((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="आपका नाम"
                    required
                    className="bg-secondary/50 border-border font-body"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-email"
                    className="font-body text-sm text-muted-foreground"
                  >
                    ईमेल · Email
                  </label>
                  <Input
                    id="inquiry-email"
                    data-ocid="inquiry.email_input"
                    type="email"
                    value={inquiryForm.email}
                    onChange={(e) =>
                      setInquiryForm((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="your@email.com"
                    required
                    className="bg-secondary/50 border-border font-body"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-message"
                    className="font-body text-sm text-muted-foreground"
                  >
                    संदेश · Message
                  </label>
                  <Textarea
                    id="inquiry-message"
                    data-ocid="inquiry.textarea"
                    value={inquiryForm.message}
                    onChange={(e) =>
                      setInquiryForm((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder="आपका संदेश..."
                    required
                    rows={4}
                    className="bg-secondary/50 border-border font-body resize-none"
                  />
                </div>

                {isInquiryError && (
                  <p
                    data-ocid="inquiry.error_state"
                    className="text-destructive text-sm font-body"
                  >
                    कुछ गलत हो गया। Please try again.
                  </p>
                )}

                <Button
                  data-ocid="inquiry.submit_button"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body rounded-full py-5"
                >
                  {isSubmitting ? "भेज रहे हैं..." : "भेजें · Send Message"}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Moon className="w-4 h-4 text-primary" />
          <span className="font-display text-foreground font-semibold">
            Raat Ki Roshni
          </span>
        </div>
        <p className="font-body text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with{" "}
          <Heart className="w-3 h-3 inline text-red-400 fill-red-400" /> using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        open={!!selectedProduct}
        isFavorite={
          selectedProduct
            ? favoriteIds.has(selectedProduct.id.toString())
            : false
        }
        onClose={() => setSelectedProduct(null)}
        onToggleFavorite={handleToggleFavorite}
      />

      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppInner />
    </QueryClientProvider>
  );
}
