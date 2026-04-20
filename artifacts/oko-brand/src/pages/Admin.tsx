import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useListProducts,
  useCreateProduct,
  useUpdateProduct,
  useDeleteProduct,
  getListProductsQueryKey,
  Product
} from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function Admin() {
  const queryClient = useQueryClient();
  const { data: products, isLoading } = useListProducts();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    tag: "",
    category: "",
    image: "",
    sizes: "",
    inStock: true
  });
  const [isFormOpen, setIsFormOpen] = useState(false);

  const resetForm = () => {
    setFormData({
      name: "", price: "", description: "", tag: "", category: "", image: "", sizes: "", inStock: true
    });
    setEditingId(null);
    setIsFormOpen(false);
  };

  const handleEdit = (p: Product) => {
    setFormData({
      name: p.name,
      price: String(p.price),
      description: p.description,
      tag: p.tag,
      category: p.category,
      image: p.image || "",
      sizes: p.sizes.join(", "),
      inStock: p.inStock
    });
    setEditingId(p.id);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: formData.name,
      price: Number(formData.price),
      description: formData.description,
      tag: formData.tag,
      category: formData.category,
      image: formData.image || null,
      sizes: formData.sizes.split(",").map(s => s.trim()).filter(Boolean),
      inStock: formData.inStock
    };

    if (editingId) {
      updateProduct.mutate({ id: editingId, data: payload }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
          resetForm();
        }
      });
    } else {
      createProduct.mutate({ data: payload }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
          resetForm();
        }
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
        }
      });
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground pt-28 pb-32">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex justify-between items-end mb-12">
          <div>
            <div className="font-mono text-primary text-sm tracking-widest uppercase mb-3">[ Control Panel ]</div>
            <h1 className="text-5xl font-display uppercase tracking-tighter">Inventory</h1>
          </div>
          {!isFormOpen && (
            <button
              onClick={() => setIsFormOpen(true)}
              className="px-6 py-3 bg-primary text-primary-foreground font-mono text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
            >
              + Add Product
            </button>
          )}
        </div>

        {isFormOpen && (
          <div className="mb-12 bg-card border border-border p-6 md:p-8">
            <div className="font-mono text-sm uppercase tracking-widest mb-6 border-b border-border pb-4 flex justify-between">
              <span>{editingId ? "Edit Product" : "New Product"}</span>
              <button onClick={resetForm} className="text-muted-foreground hover:text-foreground">Cancel</button>
            </div>
            
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Name</Label>
                <Input value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} className="rounded-none bg-transparent" required />
              </div>
              <div className="space-y-2">
                <Label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Price</Label>
                <Input type="number" step="0.01" value={formData.price} onChange={e => setFormData(p => ({ ...p, price: e.target.value }))} className="rounded-none bg-transparent" required />
              </div>
              <div className="space-y-2">
                <Label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Category</Label>
                <Input value={formData.category} onChange={e => setFormData(p => ({ ...p, category: e.target.value }))} className="rounded-none bg-transparent" required />
              </div>
              <div className="space-y-2">
                <Label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Tag (e.g. 400gsm)</Label>
                <Input value={formData.tag} onChange={e => setFormData(p => ({ ...p, tag: e.target.value }))} className="rounded-none bg-transparent" required />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Description</Label>
                <Textarea value={formData.description} onChange={e => setFormData(p => ({ ...p, description: e.target.value }))} className="rounded-none bg-transparent resize-none" required />
              </div>
              <div className="space-y-2">
                <Label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Image URL</Label>
                <Input value={formData.image} onChange={e => setFormData(p => ({ ...p, image: e.target.value }))} className="rounded-none bg-transparent" />
              </div>
              <div className="space-y-2">
                <Label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Sizes (comma separated)</Label>
                <Input value={formData.sizes} onChange={e => setFormData(p => ({ ...p, sizes: e.target.value }))} placeholder="S, M, L, XL" className="rounded-none bg-transparent" required />
              </div>
              <div className="space-y-2 md:col-span-2 flex items-center gap-3">
                <input type="checkbox" id="inStock" checked={formData.inStock} onChange={e => setFormData(p => ({ ...p, inStock: e.target.checked }))} className="w-4 h-4 rounded-none border-border accent-primary" />
                <Label htmlFor="inStock" className="font-mono text-xs uppercase tracking-widest cursor-pointer">In Stock</Label>
              </div>

              <div className="md:col-span-2 mt-4">
                <button type="submit" disabled={createProduct.isPending || updateProduct.isPending} className="px-8 py-3 bg-primary text-primary-foreground font-mono text-sm uppercase tracking-widest disabled:opacity-50">
                  {editingId ? "Save Changes" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="border border-border">
          <div className="grid grid-cols-12 gap-4 border-b border-border bg-card p-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <div className="col-span-4">Product</div>
            <div className="col-span-2">Price</div>
            <div className="col-span-2">Category</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>
          
          {isLoading ? (
            <div className="p-8 text-center font-mono text-sm">Loading inventory...</div>
          ) : (
            <div className="divide-y divide-border">
              {products?.map(product => (
                <div key={product.id} className="grid grid-cols-12 gap-4 p-4 items-center font-mono text-sm">
                  <div className="col-span-4 truncate font-bold font-sans">{product.name}</div>
                  <div className="col-span-2">${product.price.toFixed(2)}</div>
                  <div className="col-span-2 text-xs">{product.category}</div>
                  <div className="col-span-2">
                    {product.inStock ? <span className="text-green-600">In Stock</span> : <span className="text-destructive">Out</span>}
                  </div>
                  <div className="col-span-2 flex justify-end gap-3 text-xs uppercase tracking-widest">
                    <button onClick={() => handleEdit(product)} className="hover:text-primary transition-colors">Edit</button>
                    <button onClick={() => handleDelete(product.id)} className="text-destructive hover:opacity-80 transition-opacity">Del</button>
                  </div>
                </div>
              ))}
              {products?.length === 0 && (
                <div className="p-8 text-center font-mono text-sm text-muted-foreground">No products found.</div>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
