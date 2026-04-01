import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-card border-t mt-16">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h3 className="font-heading text-xl font-bold mb-3">🌿 GlamourGlow</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Natural beauty products made with love. Your skin deserves the best.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-lg font-semibold mb-3">Quick Links</h4>
          <div className="space-y-2">
            {["/", "/products", "/about", "/contact"].map((path) => (
              <Link key={path} to={path} className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                {path === "/" ? "Home" : path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
              </Link>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-heading text-lg font-semibold mb-3">Categories</h4>
          <div className="space-y-2">
            {["Hair Care", "Skincare", "Perfumes", "Lipstick", "Brushes"].map((cat) => (
              <p key={cat} className="text-sm text-muted-foreground">{cat}</p>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading text-lg font-semibold mb-3">Contact Us</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>📧 info@glamourglow.com</p>
            <p>📞 +1 (555) 123-4567</p>
            <p>📍 123 Beauty Lane, NY</p>
          </div>
        </div>
      </div>

      <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
        © 2026 GlamourGlow. By Nourhan Mahmoud All rights reserved. | Graduation Project
      </div>
    </div>
  </footer>
);

export default Footer;
