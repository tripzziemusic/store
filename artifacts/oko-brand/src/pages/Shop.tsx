import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, SlidersHorizontal, X } from "lucide-react";

const allProducts = [
  { id: 1, name: "Void Hoodie", price: "$120", image: "/product-hoodie.png", tag: "Heavyweight 400gsm", category: "Tops", material: "Organic Cotton" },
  { id: 2, name: "Parachute Cargos", price: "$145", image: "/product-pants.png", tag: "Recycled Nylon", category: "Bottoms", material: "Recycled Nylon" },
  { id: 3, name: "Concrete Tee", price: "$65", image: "/product-tee.png", tag: "Organic Cotton", category: "Tops", material: "Organic Cotton" },
  { id: 4, name: "Decay Jacket", price: "$210", image: "/product-hoodie.png", tag: "Deadstock Ripstop", category: "Outerwear", material: "Recycled Nylon" },
  { id: 5, name: "Earthworks Shorts", price: "$90", image: "/product-pants.png", tag: "Recycled Canvas", category: "Bottoms", material: "Organic Cotton" },
  { id: 6, name: "Signal Longsleeve", price: "$80", image: "/product-tee.png", tag: "Organic Cotton", category: "Tops", material: "Organic Cotton" },
  { id: 7, name: "Archive Fleece", price: "$155", image: "/product-hoodie.png", tag: "400gsm Fleece", category: "Tops", material: "Organic Cotton" },
  { id: 8, name: "Urban Ripstop Pants", price: "$130", image: "/product-pants.png", tag: "Recycled Nylon", category: "Bottoms", material: "Recycled Nylon" },
  { id: 9, name: "Brutalist Cap", price: "$45", image: "/product-tee.png", tag: "Organic Twill", category: "Accessories", material: "Organic Cotton" },
  { id: 10, name: "Concrete Quarter-Zip", price: "$135", image: "/product-hoodie.png", tag: "Heavyweight 400gsm", category: "Tops", material: "Organic Cotton" },
  { id: 11, name: "Rave Cargo Shorts", price: "$95", image: "/product-pants.png", tag: "Recycled Nylon", category: "Bottoms", material: "Recycled Nylon" },
  { id: 12, name: "Worn-In Tee Vol.2", price: "$70", image: "/product-tee.png", tag: "Organic Cotton", category: "Tops", material: "Organic Cotton" },
];

const categories = ["All", "Tops", "Bottoms", "Outerwear", "Accessories"];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = activeCategory === "All"
    ? allProducts
    : allProducts.filter(p => p.category === activeCategory);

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
          {filtered.map((product, i) => (
            <ShopProductCard key={product.id} product={product} index={i} />
          ))}
        </motion.div>
      </div>
    </main>
  );
}

function ShopProductCard({ product, index }: { product: typeof allProducts[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.07, 0.4) }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[3/4] bg-muted mb-4 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center mix-blend-luminosity opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        />
        <div className="absolute top-3 left-3 bg-background/80 backdrop-blur px-2 py-1 font-mono text-[10px] uppercase tracking-widest">
          {product.tag}
        </div>
        <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-background/90 to-transparent">
          <button className="w-full py-3 bg-primary text-primary-foreground font-mono text-xs uppercase tracking-widest hover:bg-foreground transition-colors">
            Add to Cart
          </button>
        </div>
      </div>

      <div className="flex justify-between items-start gap-2">
        <div>
          <h3 className="font-display text-lg uppercase tracking-tighter leading-tight">{product.name}</h3>
          <p className="font-mono text-xs text-muted-foreground mt-1">{product.material}</p>
        </div>
        <div className="font-mono text-sm shrink-0">{product.price}</div>
      </div>
    </motion.div>
  );
}
