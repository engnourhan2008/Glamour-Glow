import { useState, FormEvent } from "react";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { useNavigate, Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
}

interface FormErrors {
  [key: string]: string;
}

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormData>({ name: "", email: "", phone: "", address: "", city: "" });
  const [errors, setErrors] = useState<FormErrors>({});

  // Simple validation
  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email format";
    if (!form.phone.trim()) newErrors.phone = "Phone is required";
    else if (!/^\+?\d{7,15}$/.test(form.phone.replace(/\s/g, ""))) newErrors.phone = "Invalid phone number";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Simulate order placement
    clearCart();
    setSubmitted(true);
    toast.success("Order placed successfully!");
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <CheckCircle className="w-20 h-20 text-primary mx-auto mb-6" />
        <h1 className="section-title mb-4">Order Confirmed!</h1>
        <p className="text-muted-foreground text-lg mb-8">Thank you for your purchase. We'll send you a confirmation email shortly.</p>
        <Link to="/" className="btn-primary inline-block">Back to Home</Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="section-title mb-4">No items to checkout</h1>
        <Link to="/products" className="btn-primary inline-block">Browse Products</Link>
      </div>
    );
  }

  const inputClass = (field: string) =>
    `w-full px-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring ${
      errors[field] ? "border-destructive" : ""
    }`;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="section-title mb-10">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <h2 className="font-heading text-xl font-semibold">Shipping Information</h2>

          {(["name", "email", "phone", "address", "city"] as const).map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium mb-1 capitalize text-foreground">{field}</label>
              <input
                type={field === "email" ? "email" : "text"}
                placeholder={`Enter your ${field}`}
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                className={inputClass(field)}
              />
              {errors[field] && <p className="text-destructive text-sm mt-1">{errors[field]}</p>}
            </div>
          ))}

          <button type="submit" className="btn-primary w-full text-center mt-4">
            Place Order — ${cartTotal.toFixed(2)}
          </button>
        </form>

        {/* Order Summary */}
        <div className="bg-card rounded-xl p-6 h-fit" style={{ boxShadow: "var(--card-shadow)" }}>
          <h2 className="font-heading text-xl font-semibold mb-4">Order Summary</h2>
          <div className="space-y-3">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-foreground">{item.name} × {item.quantity}</span>
                <span className="text-muted-foreground">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t pt-3 flex justify-between font-bold text-lg text-foreground">
              <span>Total</span>
              <span className="text-primary">${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
