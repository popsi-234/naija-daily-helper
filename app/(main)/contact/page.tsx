"use client";

import { useState } from "react";
import { Mail, Clock, MapPin, Send, Globe, AtSign, Share2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    toast.success("Message sent successfully!");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-background animated-bg">
      <Navbar />
      <div className="pt-24 sm:pt-32 pb-16">
        <div className="container-custom max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Form */}
            <div className="lg:col-span-7">
              <h1 className="heading-1 mb-4">Get in Touch</h1>
              <p className="text-body mb-8">
                Have a question or need assistance with our tools? Our team is here to support the Nigerian digital community.
              </p>
              <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6 rounded-xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-label-sm text-on-surface-variant mb-2 uppercase tracking-wider">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="input-glow w-full"
                      placeholder="Afolabi Okafor"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-label-sm text-on-surface-variant mb-2 uppercase tracking-wider">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="input-glow w-full"
                      placeholder="afolabi@domain.ng"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-label-sm text-on-surface-variant mb-2 uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="input-glow w-full"
                    placeholder="Inquiry about BVN Validation Tool"
                    required
                  />
                </div>
                <div>
                  <label className="block font-mono text-label-sm text-on-surface-variant mb-2 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="input-glow w-full h-32 resize-none"
                    placeholder="Tell us how we can help you today..."
                    required
                    rows={6}
                  />
                </div>
                <button type="submit" disabled={loading} className="btn-primary">
                  {loading ? "Sending..." : "Send Message"}
                  <Send className="h-4 w-4 ml-2" />
                </button>
              </form>
            </div>

            {/* Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="glass-card p-6 border-l-4 border-l-primary rounded-xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-inter font-bold text-on-surface">Email Us</h3>
                    <p className="font-mono text-xs text-on-surface-variant">Direct support line</p>
                  </div>
                </div>
                <p className="font-inter text-on-surface">support@naijadailyhelper.ng</p>
              </div>

              <div className="glass-card p-6 rounded-xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-tertiary/10 flex items-center justify-center text-tertiary">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-inter font-bold text-on-surface">Hours</h3>
                    <p className="font-mono text-xs text-on-surface-variant">Lagos Standard Time</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between font-inter">
                    <span className="text-on-surface-variant">Mon - Fri</span>
                    <span className="text-on-surface">08:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between font-inter">
                    <span className="text-on-surface-variant">Saturday</span>
                    <span className="text-on-surface">10:00 - 14:00</span>
                  </div>
                </div>
              </div>

              <div className="glass-card p-6 rounded-xl">
                <h3 className="font-inter font-bold text-on-surface mb-4">Connect</h3>
                <div className="flex gap-3">
                  {[Globe, AtSign, Share2].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary hover:border-primary transition-all"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
