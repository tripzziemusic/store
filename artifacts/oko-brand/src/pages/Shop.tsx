import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, SlidersHorizontal, X } from "lucide-react";
import { useListProducts, Product } from "@workspace/api-client-react";
import { useCart } from "@/context/CartContext";

const categories = ["All", "Tops", "Bottoms", "Outerwear", "Accessories"];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [filterOpen, setFilterOpen] = useState(false);
  
  const { data: allProducts, isLoading } = useListProducts();

  const filtered = allProducts
    ? activeCategory === "All"
      ? allProducts
      : allProducts.filter(p => p.category === activeCategory)
    : [];

  return (
    <main className="bg-background text-foreground min-h-screen pt-28">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-start justify-between mb-16 gap-6 flex-wrap">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors mb-6 group">
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
            <div className="font-mono text-primary text-sm tracking-widest uppercase mb-3">[ All Products ]</div>
            <h1 className="text-6xl md:text-8xl font-display uppercase tracking-tighter leading-none">
              The Archive
            </h1>
            <p className="font-mono text-muted-foreground text-sm mt-4">{filtered.length} pieces</p>
          </div>

          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="flex items-center gap-2 font-mono text-sm uppercase tracking-widest border border-border px-5 py-3 hover:border-primary hover:text-primary transition-colors mt-auto"
          >
            {filterOpen ? <X size={14} /> : <SlidersHorizontal size={14} />}
            Filter
          </button>
        </div>

        <div className="border-t border-border pt-8 mb-12 flex flex-wrap gap-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-mono text-xs uppercase tracking-widest px-5 py-2 border transition-colors ${
                activeCategory === cat
                  ? "border-primary text-primary"
                  : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 pb-32"
        >
          {isLoading ? (
            Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] bg-border mb-4" />
                <div className="h-6 bg-border w-2/3 mb-2" />
                <div className="h-4 bg-border w-1/3" />
              </div>
            ))
          ) : (
            filtered.map((product, i) => (
              <ShopProductCard key={product.id} product={product} index={i} />
            ))
          )}
        </motion.div>
      </div>
    </main>
  );
}

function ShopProductCard({ product, index }: { product: Product; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes.length > 0 ? product.sizes[0] : "OS");

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, selectedSize);
  };

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.07, 0.4) }}
      className="group cursor-pointer flex flex-col"
    >
      <div className="relative aspect-[3/4] bg-muted mb-4 overflow-hidden">
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center mix-blend-luminosity opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          />
        )}
        <div className="absolute top-3 left-3 bg-background/80 backdrop-blur px-2 py-1 font-mono text-[10px] uppercase tracking-widest">
          {product.tag}
        </div>
        
        {/* Cart overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-background/95 to-transparent/50">
          <div className="flex gap-2 mb-3 overflow-x-auto pb-1" onClick={e => e.stopPropagation()}>
            {product.sizes.map(s => (
              <button 
                key={s}
                onClick={() => setSelectedSize(s)}
                className={`font-mono text-[10px] uppercase tracking-widest px-2 py-1 border shrink-0 ${
                  selectedSize === s 
                    ? "bg-foreground text-background border-foreground" 
                    : "bg-background/80 text-foreground border-border hover:border-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <button 
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="w-full py-3 bg-primary text-primary-foreground font-mono text-xs uppercase tracking-widest hover:bg-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {product.inStock ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>

      <div className="flex justify-between items-start gap-2 mt-auto">
        <div>
          <h3 className="font-display text-lg uppercase tracking-tighter leading-tight">{product.name}</h3>
          <p className="font-mono text-xs text-muted-foreground mt-1">
            {product.inStock ? "In Stock" : "Sold Out"}
          </p>
        </div>
        <div className="font-mono text-sm shrink-0">${product.price.toFixed(2)}</div>
      </div>
    </motion.div>
  );
}
