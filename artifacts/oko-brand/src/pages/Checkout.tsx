import { useState } from "react";
import { Link } from "wouter";
import { useCart } from "@/context/CartContext";
import { useCreateOrder } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function Checkout() {
  const { items, cartCount, clearCart } = useCart();
  const createOrder = useCreateOrder();
  const [successOrderId, setSuccessOrderId] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
  });

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const total = subtotal; // Assume no tax/shipping for brutalist simplicity

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    createOrder.mutate(
      {
        data: {
          fullName: formData.fullName,
          phone: formData.phone,
          address: formData.address,
          items: items.map(item => ({
            productId: item.productId,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            size: item.size
          })),
        },
      },
      {
        onSuccess: (order) => {
          setSuccessOrderId(order.id);
          clearCart();
        },
      }
    );
  };

  if (successOrderId) {
    return (
      <main className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <div className="font-mono text-primary text-sm tracking-widest uppercase mb-4">[ Order Confirmed ]</div>
          <h1 className="text-5xl font-display uppercase tracking-tighter mb-6">Payment Secured</h1>
          <p className="font-mono text-sm text-muted-foreground mb-8">
            Your order #{successOrderId} is in our system. You will receive tracking details once shipped.
          </p>
          <Link href="/shop" className="inline-block px-8 py-4 bg-primary text-primary-foreground font-mono uppercase tracking-widest text-sm hover:opacity-80 transition-opacity">
            Return to Archive
          </Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-background text-foreground flex items-center justify-center p-6 pt-28">
        <div className="text-center">
          <h1 className="text-6xl font-display uppercase tracking-tighter mb-6">Empty Void</h1>
          <p className="font-mono text-sm text-muted-foreground mb-8">Your cart contains nothing.</p>
          <Link href="/shop" className="inline-block px-8 py-4 border border-border hover:border-primary font-mono uppercase tracking-widest text-sm transition-colors">
            Enter Archive
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground pt-28 pb-32">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <h1 className="text-5xl md:text-7xl font-display uppercase tracking-tighter mb-12">Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Order Summary */}
          <div>
            <div className="font-mono text-xs uppercase tracking-widest border-b border-border pb-4 mb-6 flex justify-between">
              <span>Items ({cartCount})</span>
              <span>Subtotal</span>
            </div>
            
            <div className="space-y-6 mb-8">
              {items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start">
                  <div>
                    <div className="font-display text-lg uppercase tracking-tighter">{item.name}</div>
                    <div className="font-mono text-xs text-muted-foreground mt-1">Size: {item.size} / Qty: {item.quantity}</div>
                  </div>
                  <div className="font-mono text-sm">${(item.price * item.quantity).toFixed(2)}</div>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-6 font-mono text-sm">
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">Shipping</span>
                <span>Calculated at next step</span>
              </div>
              <div className="flex justify-between text-lg mt-4 pt-4 border-t border-border font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Checkout Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-8 bg-card p-8 border border-border">
              <div className="font-mono text-sm uppercase tracking-widest mb-6 border-b border-border pb-4">
                Shipping Details
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="fullName" className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Full Name</Label>
                  <Input 
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => setFormData(p => ({ ...p, fullName: e.target.value }))}
                    className="font-mono bg-transparent border-border rounded-none focus-visible:ring-0 focus-visible:border-primary px-4 py-6 text-sm"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone" className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Phone Number</Label>
                  <Input 
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData(p => ({ ...p, phone: e.target.value }))}
                    className="font-mono bg-transparent border-border rounded-none focus-visible:ring-0 focus-visible:border-primary px-4 py-6 text-sm"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="address" className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Delivery Address</Label>
                  <Textarea 
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData(p => ({ ...p, address: e.target.value }))}
                    className="font-mono bg-transparent border-border rounded-none focus-visible:ring-0 focus-visible:border-primary px-4 py-3 min-h-[120px] text-sm resize-none"
                    required
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={createOrder.isPending}
                className="w-full py-4 bg-primary text-primary-foreground font-mono text-sm uppercase tracking-widest hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {createOrder.isPending ? "Processing..." : "Complete Order"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
