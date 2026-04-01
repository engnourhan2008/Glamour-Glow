import { useParams, Link } from "react-router-dom";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import ProductCard from "@/components/ProductCard";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="section-title">Product Not Found</h1>
        <Link to="/products" className="btn-primary mt-6 inline-block">Back to Products</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <Link to="/products" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image */}
        <div className="rounded-2xl overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-[500px] object-cover" width={400} height={400} />
        </div>

        {/* Details */}
        <div className="space-y-6">
          {product.tag && (
            <span className="bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full font-medium">{product.tag}</span>
          )}
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">{product.name}</h1>

          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className="text-lg">{i < Math.floor(product.rating) ? "⭐" : "☆"}</span>
            ))}
            <span className="text-muted-foreground ml-2">({product.rating} / 5)</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</span>
            {product.oldPrice && (
              <span className="text-xl text-muted-foreground line-through">${product.oldPrice.toFixed(2)}</span>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed text-lg">{product.description}</p>

          <button onClick={handleAdd} className="btn-primary inline-flex items-center gap-2 text-lg">
            <ShoppingCart className="w-5 h-5" /> Add to Cart
          </button>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="section-title mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
