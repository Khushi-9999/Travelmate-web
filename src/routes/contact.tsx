import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Mail, Send, CheckCircle, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — Travel Mate" },
      { name: "description", content: "Get in touch with the Travel Mate team for trip planning, questions, or support." },
      { property: "og:title", content: "Contact — Travel Mate" },
      { property: "og:description", content: "Get in touch with the Travel Mate team for trip planning, questions, or support." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from("contact_inquiries").insert(form);
    setLoading(false);
    if (!error) {
      setSubmitted(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-secondary py-16 text-secondary-foreground">
        <div className="container-tight">
          <h1 className="font-heading text-4xl font-bold md:text-6xl">Contact us</h1>
          <p className="mt-4 max-w-2xl text-lg text-secondary-foreground/80">
            Questions, feedback, or trip planning requests? We would love to hear from you.
          </p>
        </div>
      </div>

      <div className="container-tight py-12">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl font-bold text-foreground">Send us a message</h2>
            {submitted ? (
              <div className="mt-6 rounded-2xl bg-accent-green/10 p-6 text-accent-green-foreground">
                <div className="flex items-center gap-2 text-lg font-semibold">
                  <CheckCircle className="h-6 w-6" />
                  Thank you for reaching out!
                </div>
                <p className="mt-2 text-sm">We have received your message and will get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground">Name</label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-input bg-background py-3 px-4 text-foreground outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground">Email</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-input bg-background py-3 px-4 text-foreground outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground">Subject</label>
                  <input
                    required
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full rounded-xl border border-input bg-background py-3 px-4 text-foreground outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-xl border border-input bg-background py-3 px-4 text-foreground outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
                >
                  {loading ? "Sending..." : <><Send className="h-5 w-5" /> Send message</>}
                </button>
              </form>
            )}
          </div>

          <div className="space-y-8">
            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <div className="mb-4 inline-flex rounded-full bg-accent-orange/10 p-3 text-accent-orange">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground">Email us</h3>
              <p className="mt-2 text-muted-foreground">hello@wanderlust.travel</p>
            </div>
            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <div className="mb-4 inline-flex rounded-full bg-primary/10 p-3 text-primary">
                <MessageSquare className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground">Trip planning</h3>
              <p className="mt-2 text-muted-foreground">
                For custom itineraries, group bookings, and special requests, use the form and we will connect you with a travel specialist.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
