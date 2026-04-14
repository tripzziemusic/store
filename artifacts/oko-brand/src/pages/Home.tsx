import { useRef, useEffect } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowRight, MoveRight } from "lucide-react";

const products = [
  { id: 1, name: "Void Hoodie", price: "$120", image: "/product-hoodie.png", tag: "Heavyweight 400gsm" },
  { id: 2, name: "Parachute Cargos", price: "$145", image: "/product-pants.png", tag: "Recycled Nylon" },
  { id: 3, name: "Concrete Tee", price: "$65", image: "/product-tee.png", tag: "Organic Cotton" },
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });

  return (
    <main ref={containerRef} className="bg-background text-foreground overflow-hidden">
      <HeroSection scrollYProgress={scrollYProgress} />
      <MarqueeSection />
      <ManifestoSection />
      <FeaturedCollectionSection />
      <MaterialSection />
      <LookbookSection />
      <NewsletterSection />
      <Footer />
    </main>
  );
}

function HeroSection({ scrollYProgress }: { scrollYProgress: any }) {
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden">
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="/hero.png" 
          alt="öko brand lifestyle" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </motion.div>

      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center mt-20">
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-[15vw] md:text-[12rem] leading-[0.8] font-bold text-primary tracking-tighter mix-blend-difference"
        >
          öko
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-6 font-mono text-sm md:text-base uppercase tracking-widest text-white/80 max-w-md"
        >
          Raw Urban Energy. Zero Compromise. Earth Conscious.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12"
        >
          <a 
            href="#collection"
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-mono uppercase tracking-widest text-sm font-bold hover:bg-white transition-colors"
          >
            Enter Drop 01 <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-6 md:left-12 z-10 font-mono text-xs uppercase tracking-widest text-white/50">
        FW_25 // Vol. 1
      </div>
      <div className="absolute bottom-8 right-6 md:right-12 z-10 font-mono text-xs uppercase tracking-widest text-white/50">
        Scroll to explore
      </div>
    </section>
  );
}

function MarqueeSection() {
  return (
    <div className="w-full py-6 bg-primary text-primary-foreground overflow-hidden flex whitespace-nowrap border-y border-transparent">
      <div className="animate-marquee flex gap-12 items-center font-display text-4xl uppercase tracking-tighter font-bold">
        <span>No Greenwashing</span>
        <span className="opacity-50">///</span>
        <span>Just Good Shit</span>
        <span className="opacity-50">///</span>
        <span>100% Organic</span>
        <span className="opacity-50">///</span>
        <span>Recycled Synthetics</span>
        <span className="opacity-50">///</span>
        <span>No Greenwashing</span>
        <span className="opacity-50">///</span>
        <span>Just Good Shit</span>
        <span className="opacity-50">///</span>
        <span>100% Organic</span>
        <span className="opacity-50">///</span>
        <span>Recycled Synthetics</span>
      </div>
    </div>
  );
}

function ManifestoSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section id="manifesto" className="py-32 md:py-48 px-6 bg-background">
      <div className="container mx-auto max-w-5xl">
        <div className="font-mono text-primary text-sm tracking-widest uppercase mb-12">[ 01. The Ethos ]</div>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-6xl lg:text-7xl font-display uppercase tracking-tighter leading-[0.9]"
        >
          <span className="text-muted-foreground">The world is burning.</span> <br />
          <span className="text-foreground">That doesn't mean we have to wear trash.</span>
          <br /><br />
          <span className="text-primary text-stroke-primary mix-blend-difference">öko</span> is the intersection of brutalist design and sustainable practice. Limited runs. Deadstock fabrics. Zero plastic packaging.
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedCollectionSection() {
  return (
    <section id="collection" className="py-24 px-6 bg-card border-t border-border">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <div className="font-mono text-primary text-sm tracking-widest uppercase mb-4">[ 02. Drop 01 ]</div>
            <h2 className="text-5xl md:text-7xl font-display uppercase tracking-tighter">The Void <br/>Collection</h2>
          </div>
          <Link href="/shop" className="flex items-center gap-2 font-mono uppercase tracking-widest text-sm hover:text-primary transition-colors border-b border-foreground hover:border-primary pb-1">
            View Complete Archive <MoveRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: any, index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[3/4] bg-muted mb-6 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover object-center mix-blend-luminosity opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        />
        <div className="absolute top-4 left-4 bg-background/80 backdrop-blur px-3 py-1 font-mono text-xs uppercase tracking-widest">
          {product.tag}
        </div>
      </div>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-display text-2xl uppercase tracking-tighter">{product.name}</h3>
          <p className="font-mono text-sm text-muted-foreground mt-1">Sizes: S, M, L, XL</p>
        </div>
        <div className="font-mono text-lg">{product.price}</div>
      </div>
    </motion.div>
  );
}

function MaterialSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section className="py-32 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="font-mono text-primary text-sm tracking-widest uppercase mb-6">[ 03. Engineering ]</div>
            <h2 className="text-5xl md:text-6xl font-display uppercase tracking-tighter mb-8 leading-none">
              Built for the <br/>Concrete <br/>Jungle.
            </h2>
            <div className="space-y-6 font-mono text-sm md:text-base text-muted-foreground">
              <p>
                We don't compromise on weight. Our hoodies use custom-milled 400gsm organic cotton that drops perfectly and lasts a lifetime.
              </p>
              <p>
                The hardware? Deadstock military-grade zips and pulls. 
                The synthetics? 100% recycled nylon ripstop that repels water while keeping plastic out of our oceans.
              </p>
            </div>
            <button className="mt-10 px-8 py-4 border border-primary text-primary font-mono uppercase tracking-widest text-sm hover:bg-primary hover:text-primary-foreground transition-colors">
              Read the tech specs
            </button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 aspect-square md:aspect-video lg:aspect-square relative overflow-hidden bg-muted"
          >
            <img 
              src="/texture.png" 
              alt="Fabric texture detail" 
              className="w-full h-full object-cover"
            />
            {/* Scannable markers for aesthetics */}
            <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-primary" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-primary" />
            <div className="absolute top-4 left-4 font-mono text-xs text-primary">SCAN_001</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function LookbookSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="lookbook" className="relative h-[80dvh] w-full overflow-hidden flex items-center justify-center">
      <motion.div
        ref={ref}
        initial={{ scale: 1.1 }}
        animate={isInView ? { scale: 1 } : { scale: 1.1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="/lookbook-1.png" 
          alt="Rave lookbook" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/50 mix-blend-multiply" />
      </motion.div>

      <div className="relative z-10 text-center">
        <h2 className="text-6xl md:text-8xl font-display uppercase tracking-tighter text-white drop-shadow-2xl">
          Night <br/>Shift
        </h2>
        <p className="mt-4 font-mono uppercase tracking-widest text-primary font-bold">Campaign 01</p>
      </div>
    </section>
  );
}

function NewsletterSection() {
  return (
    <section className="py-32 px-6 bg-primary text-primary-foreground">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-5xl md:text-7xl font-display uppercase tracking-tighter mb-6">Join the Cult</h2>
        <p className="font-mono text-sm md:text-base mb-12 max-w-xl mx-auto opacity-80">
          Limited drops. Secret locations. No spam. Sign up to get notified 24 hours before the next drop goes public.
        </p>
        
        <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
          <input 
            type="email" 
            placeholder="ENTER YOUR EMAIL" 
            className="flex-1 bg-transparent border-b-2 border-primary-foreground/30 px-4 py-4 font-mono text-lg uppercase focus:outline-none focus:border-primary-foreground placeholder:text-primary-foreground/50"
          />
          <button 
            type="button"
            className="px-8 py-4 bg-primary-foreground text-primary font-display text-xl uppercase tracking-tighter hover:bg-black hover:text-white transition-colors"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 px-6 bg-background border-t border-border">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-3xl font-display font-bold tracking-tighter">öko</div>
        
        <div className="flex gap-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">Insta</a>
          <a href="#" className="hover:text-primary transition-colors">TikTok</a>
          <a href="#" className="hover:text-primary transition-colors">Terms</a>
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
        </div>
        
        <div className="font-mono text-xs text-muted-foreground">
          © 2025 ÖKO WORLDWIDE.
        </div>
      </div>
    </footer>
  );
}
