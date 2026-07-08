import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone, Linkedin, Github, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "2411cs010673@mallareddyuniversity.ac.in",
    href: "mailto:2411cs010673@mallareddyuniversity.ac.in",
  },
  { icon: Phone, label: "Phone", value: "+91 9347869462", href: "tel:9347869462" },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Harikrishna Goud",
    href: "https://www.linkedin.com/in/palamuru-harikrishna-goud/",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "HarikrishnaGoud821",
    href: "https://github.com/HarikrishnaGoud821/",
  },
];

const ContactSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setLoading(true);
  if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
  toast({
    title: "All fields required",
    description: "Please fill all fields properly.",
  });
  setLoading(false);
  return;
}


  emailjs
    .send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: form.name,
        from_email: form.email,
        message: form.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then(() => {
      setLoading(false); 
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });

      setForm({
        name: "",
        email: "",
        message: "",
      });
    })
    .catch(() => {
      setLoading(false);
      toast({
        title: "Failed to send",
        description: "Please try again later.",
      });
    });
};

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-3">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">05</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold">Contact</h2>
          </div>

          <div className="md:col-span-9">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Info */}
              <div className="space-y-6">
                <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
                  Have a question or want to work together? I'd love to hear from you.
                </p>
                {contactInfo.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-foreground group-hover:bg-card transition-colors">
                      <c.icon size={16} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{c.label}</p>
                      <p className="text-sm font-medium group-hover:text-muted-foreground transition-colors">
                        {c.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="bg-card border-border"
                />
                <Input
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="bg-card border-border"
                />
                <Textarea
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  className="bg-card border-border"
                />
                <Button type="submit" className="w-full gap-2" disabled={loading}>
                {loading ? "Sending..." : <><Send size={14} /> Send Message</>}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
