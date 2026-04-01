import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import heroBanner from "@/assets/hero-banner.jpg";
import { useState } from "react";

const Index = () => {
  const [activeTab, setActiveTab] = useState("all");

  // Filter trending products by tab
  const filteredProducts = activeTab === "all"
    ? products.slice(0, 8)
    : products.filter((p) => p.category === activeTab).slice(0, 8);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden" style={{ background: "var(--hero-gradient)" }}>
        <div className="container mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 space-y-6 text-center md:text-left animate-fade-in">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Natural Beauty</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground leading-tight">
              Aloe Vera<br />Cosmetics
            </h1>
            <p className="text-muted-foreground text-lg max-w-md mx-auto md:mx-0">
              Discover our collection of natural beauty products crafted with pure aloe vera extracts for radiant, healthy skin.
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <Link to="/products" className="btn-primary inline-flex items-center gap-2">
                Shop Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/about" className="btn-outline">Learn More</Link>
            </div>
          </div>
          <div className="flex-1">
            <img src={heroBanner} alt="Aloe Vera Cosmetics Collection" className="rounded-2xl shadow-2xl w-full max-w-lg mx-auto" width={1920} height={800} />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="section-title mb-3">Shop by Category</h2>
        <p className="text-center text-muted-foreground mb-10">Find exactly what you need</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link to={`/products?category=${cat.slug}`} key={cat.slug} className="category-card">
              <span className="text-4xl">{cat.icon}</span>
              <span className="font-medium text-foreground text-sm">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Offers Banner */}
      <section className="container mx-auto px-4">
        <div className="bg-primary rounded-2xl p-8 md:p-12 text-center text-primary-foreground">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3">Summer Sale 🌞</h2>
          <p className="text-lg opacity-90 mb-6">Up to 40% off on selected skincare & perfume items</p>
          <Link to="/products" className="inline-block bg-background text-foreground px-8 py-3 rounded-full font-medium hover:opacity-90 transition-opacity">
            Shop the Sale
          </Link>
        </div>
      </section>

      {/* Trending Products */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="section-title mb-3">Trending Products</h2>
        <p className="text-center text-muted-foreground mb-8">Most loved by our customers</p>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {[{ label: "All", value: "all" }, ...categories.map((c) => ({ label: c.name, value: c.slug }))].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeTab === tab.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-secondary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/products" className="btn-outline inline-flex items-center gap-2">
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
