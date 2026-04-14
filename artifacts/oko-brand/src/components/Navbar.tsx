import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Menu, X, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b border-transparent",
          scrolled ? "bg-background/80 backdrop-blur-md border-border py-4" : "bg-transparent py-6"
        )}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link href="/" className="text-3xl font-display font-bold tracking-tighter hover:text-primary transition-colors">
            öko
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#collection" className="font-mono text-sm uppercase tracking-widest hover:text-primary transition-colors">Drop 01</a>
            <a href="#manifesto" className="font-mono text-sm uppercase tracking-widest hover:text-primary transition-colors">Ethos</a>
            <Link href="/shop" className="font-mono text-sm uppercase tracking-widest hover:text-primary transition-colors">Shop All</Link>
          </nav>

          <div className="flex items-center gap-6">
            <button className="hidden md:flex items-center gap-2 font-mono text-sm uppercase tracking-widest hover:text-primary transition-colors">
              <span>Cart</span>
              <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">2</span>
            </button>
            <button className="md:hidden relative z-50 text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div 
        className={cn(
          "fixed inset-0 bg-background z-30 flex flex-col justify-center px-6 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]",
          mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <nav className="flex flex-col gap-8 text-4xl font-display tracking-tighter uppercase">
          <a href="#collection" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary transition-colors">Drop 01</a>
          <a href="#manifesto" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary transition-colors">Ethos</a>
          <Link href="/shop" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary transition-colors">Shop All</Link>
          <div className="h-px w-full bg-border my-4" />
          <button className="flex items-center gap-4 hover:text-primary transition-colors text-left" onClick={() => setMobileMenuOpen(false)}>
            <span>Cart</span>
            <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-bold">2</span>
          </button>
        </nav>
      </div>
    </>
  );
}
