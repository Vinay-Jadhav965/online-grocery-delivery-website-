import { useState } from 'react';
import { useIsAdmin } from '../../hooks/useUserProfile';
import { useSearchProducts, useDeleteProduct } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import AccessDeniedScreen from '../../components/AccessDeniedScreen';
import ProductForm from '../../components/admin/ProductForm';
import { toast } from 'sonner';
import type { Product } from '../../backend';

export default function ProductManagementPage() {
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: products = [], isLoading: productsLoading } = useSearchProducts(' ');
  const deleteProduct = useDeleteProduct();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  if (adminLoading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return <AccessDeniedScreen />;
  }

  const handleDelete = async (productId: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      await deleteProduct.mutateAsync(productId);
      toast.success('Product deleted successfully');
    } catch (error) {
      toast.error('Failed to delete product');
      console.error(error);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Product Management</h1>
        <Button onClick={() => setIsFormOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Product
        </Button>
      </div>

      {isFormOpen && (
        <ProductForm
          product={editingProduct}
          onClose={handleCloseForm}
          onSuccess={handleCloseForm}
        />
      )}

      {productsLoading ? (
        <p className="text-center text-muted-foreground">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="text-center text-muted-foreground">No products yet. Add your first product!</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => {
            const imageUrl = product.image.getDirectURL();
            return (
              <Card key={product.id}>
                <CardContent className="p-6 space-y-4">
                  <img
                    src={imageUrl}
                    alt={product.name}
                    className="w-full aspect-square object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="font-semibold">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">{product.category}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-green-600">
                      ${(Number(product.price) / 100).toFixed(2)}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      Stock: {Number(product.stock)}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 gap-2"
                      onClick={() => handleEdit(product)}
                    >
                      <Pencil className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(product.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
