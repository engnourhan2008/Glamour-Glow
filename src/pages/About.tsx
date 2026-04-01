const About = () => (
  <div className="container mx-auto px-4 py-16">
    <h1 className="section-title mb-4">About GlamourGlow</h1>
    <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
      We believe that beauty should be natural, accessible, and sustainable.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
      <img
        src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=400&fit=crop"
        alt="Natural cosmetics ingredients"
        className="rounded-2xl w-full h-80 object-cover"
        loading="lazy"
        width={600}
        height={400}
      />
      <div className="space-y-4">
        <h2 className="font-heading text-2xl font-semibold text-foreground">Our Story</h2>
        <p className="text-muted-foreground leading-relaxed">
          Founded in 2020, GlamourGlow started with a simple mission: to create beauty products that are as good for the planet as they are for your skin. Our founder, inspired by traditional aloe vera remedies, set out to build a brand that combines nature's best ingredients with modern science.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Today, we offer over 50 products across skincare, haircare, makeup, and fragrances — all made with ethically sourced, cruelty-free ingredients.
        </p>
      </div>
    </div>

    {/* Values */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        { icon: "🌱", title: "100% Natural", desc: "All products made with natural, organic ingredients sourced from trusted farms." },
        { icon: "🐰", title: "Cruelty Free", desc: "We never test on animals. Beauty should be kind to all living beings." },
        { icon: "♻️", title: "Eco Packaging", desc: "Sustainable, recyclable packaging because we care about our planet." },
      ].map((v) => (
        <div key={v.title} className="category-card text-center">
          <span className="text-5xl">{v.icon}</span>
          <h3 className="font-heading text-lg font-semibold text-foreground">{v.title}</h3>
          <p className="text-sm text-muted-foreground">{v.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export default About;
