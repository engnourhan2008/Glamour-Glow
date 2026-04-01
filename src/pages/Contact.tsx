import { useState, FormEvent } from "react";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields");
      return;
    }
    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  const inputClass = "w-full px-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="section-title mb-4">Contact Us</h1>
      <p className="text-center text-muted-foreground max-w-xl mx-auto mb-12">
        Have a question? We'd love to hear from you.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1 text-foreground">Name</label>
            <input type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-foreground">Email</label>
            <input type="email" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-foreground">Message</label>
            <textarea rows={5} placeholder="Your message..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputClass} />
          </div>
          <button type="submit" className="btn-primary w-full text-center">Send Message</button>
        </form>

        {/* Info */}
        <div className="space-y-8">
          {[
            { icon: "📍", title: "Address", text: "123 Beauty Lane, Suite 100\nNew York, NY 10001" },
            { icon: "📧", title: "Email", text: "info@glamourglow.com\nsupport@glamourglow.com" },
            { icon: "📞", title: "Phone", text: "+1 (555) 123-4567\nMon - Fri, 9am - 6pm" },
          ].map((info) => (
            <div key={info.title} className="flex gap-4">
              <span className="text-2xl">{info.icon}</span>
              <div>
                <h3 className="font-heading font-semibold text-foreground">{info.title}</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-line">{info.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;
