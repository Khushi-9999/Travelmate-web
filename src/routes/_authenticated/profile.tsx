import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { User, Mail, MapPin, Save, Loader2, Calendar, Trash2 } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/_authenticated/profile")({
  component: ProfilePage,
  head: () => ({
    meta: [
      { title: "Profile — Travel Mate" },
      { name: "description", content: "Manage your Travel Mate profile and saved AI itineraries." },
      { property: "og:title", content: "Profile — Travel Mate" },
      { property: "og:description", content: "Manage your Travel Mate profile and saved AI itineraries." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/profile" },
    ],
    links: [{ rel: "canonical", href: "/profile" }],
  }),
});

function ProfilePage() {
  const { user } = useAuth();

  const { data: profile, refetch } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("*").single();
      return data;
    },
  });

  const { data: plans, refetch: refetchPlans } = useQuery({
    queryKey: ["ai-plans"],
    queryFn: async () => {
      const { data } = await supabase.from("ai_plans").select("*").order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const [form, setForm] = useState({ full_name: profile?.full_name || "", bio: profile?.bio || "", location: profile?.location || "" });
  const [saving, setSaving] = useState(false);

  const saveProfile = async () => {
    setSaving(true);
    await supabase.from("profiles").upsert({
      id: user!.id,
      email: user!.email ?? "",
      full_name: form.full_name,
      bio: form.bio,
      location: form.location,
    });
    setSaving(false);
    refetch();
  };

  const deletePlan = async (id: string) => {
    await supabase.from("ai_plans").delete().eq("id", id);
    refetchPlans();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-secondary py-12 text-secondary-foreground">
        <div className="container-tight">
          <h1 className="font-heading text-4xl font-bold md:text-5xl">Profile</h1>
          <p className="mt-2 text-secondary-foreground/80">Manage your account and saved plans.</p>
        </div>
      </div>

      <div className="container-tight py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <h2 className="mb-4 font-heading text-xl font-bold text-foreground">Personal info</h2>
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-semibold text-foreground">Full name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      value={form.full_name}
                      onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                      className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-4 text-foreground outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-foreground">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="email"
                      disabled
                      value={user?.email || ""}
                      className="w-full rounded-xl border border-input bg-muted py-3 pl-10 pr-4 text-muted-foreground"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-foreground">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="e.g. San Francisco, CA"
                      className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-4 text-foreground outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-foreground">Bio</label>
                  <textarea
                    rows={4}
                    value={form.bio}
                    onChange={(e) => setForm({ ...form, bio: e.target.value })}
                    className="w-full rounded-xl border border-input bg-background py-3 px-4 text-foreground outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <button
                  onClick={saveProfile}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
                >
                  {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
                  Save profile
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <h2 className="mb-4 font-heading text-xl font-bold text-foreground">Saved AI plans</h2>
              {plans?.length === 0 ? (
                <p className="text-muted-foreground">You have no saved itineraries yet.</p>
              ) : (
                <div className="space-y-4">
                  {plans?.map((p) => (
                    <div key={p.id} className="rounded-xl border border-border p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-heading text-lg font-bold text-foreground">{p.destination}</h3>
                          <p className="text-sm text-muted-foreground">
                            {p.duration_days} days • {p.budget_level} • {p.travel_style}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            <Calendar className="inline h-3 w-3" /> Saved {new Date(p.created_at || "").toLocaleDateString()}
                          </p>
                        </div>
                        <button
                          onClick={() => deletePlan(p.id)}
                          className="rounded-full p-2 text-destructive hover:bg-destructive/10"
                          aria-label="Delete plan"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-primary to-accent-orange p-6 text-primary-foreground shadow-lg">
            <div className="mb-4 inline-flex rounded-full bg-white/20 p-3">
              <User className="h-8 w-8" />
            </div>
            <h3 className="font-heading text-xl font-bold">Travel Mate member</h3>
            <p className="mt-2 text-sm text-primary-foreground/90">
              You are signed in and can save wishlists, create AI itineraries, and manage your profile.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
