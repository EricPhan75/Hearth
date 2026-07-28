import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import HearthShell from "@/components/hearth/HearthShell";
import ReturnHomeButton from "@/components/hearth/ReturnHomeButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/AuthContext";
import { base44 } from "@/api/base44Client";

function getInitials(user) {
  if (user?.full_name) {
    return user.full_name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");
  }
  if (user?.email) {
    return user.email[0].toUpperCase();
  }
  return "?";
}

export default function UserProfile() {
  const { user, isLoadingAuth, checkUserAuth } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (!user) return;
    setFullName(user.full_name ?? "");
    setEmail(user.email ?? "");
    setPhone(user.phone ?? "");
    setDirty(false);
  }, [user]);

  const handleChange = (setter) => (e) => {
    setter(e.target.value);
    setDirty(true);
  };

  async function handleSave(e) {
    e.preventDefault();
    if (!user) return;

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      toast.error("Please enter your name.");
      return;
    }
    if (!trimmedEmail) {
      toast.error("Please enter your email.");
      return;
    }

    setSaving(true);
    try {
      await base44.auth.updateMe({
        full_name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone || null,
      });
      await checkUserAuth();
      setDirty(false);
      toast.success("Profile updated");
    } catch (err) {
      const message =
        err?.data?.message || err?.message || "Could not save your profile. Please try again.";
      toast.error(message);
    } finally {
      setSaving(false);
    }
  }

  const initials = getInitials(user);

  return (
    <HearthShell>
      <ReturnHomeButton className="mb-4" />
      <div className="mb-6">
        <div className="font-hand text-xl text-terracotta">your account ✨</div>
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-charcoal mt-1">User Profile</h1>
        <p className="text-sm text-soft-brown mt-1 max-w-xl">
          Your Base44 login details. Household member profiles are chosen separately from the living room.
        </p>
      </div>

      {isLoadingAuth && !user ? (
        <div className="flex items-center justify-center py-16 text-soft-brown gap-2">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading profile…
        </div>
      ) : !user ? (
        <p className="text-sm text-soft-brown">Sign in to view and edit your profile.</p>
      ) : (
        <form onSubmit={handleSave} className="max-w-lg">
          <section className="bg-white rounded-2xl border border-[#E8DDC8] cozy-shadow p-5 mb-6">
            <div className="flex items-center gap-4 mb-6 pb-5 border-b border-[#E8DDC8]">
              <div
                className="h-14 w-14 rounded-full flex items-center justify-center text-white text-lg font-semibold shrink-0"
                style={{ background: "linear-gradient(135deg, #C5705D, #D4A857)" }}
              >
                {user.profile_picture ? (
                  <img
                    src={user.profile_picture}
                    alt=""
                    className="h-14 w-14 rounded-full object-cover"
                  />
                ) : (
                  initials
                )}
              </div>
              <div className="min-w-0">
                <p className="font-serif font-semibold text-charcoal truncate">
                  {user.full_name || "Your account"}
                </p>
                <p className="text-xs text-soft-brown truncate">{user.email}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="full_name" className="text-charcoal">
                  Full name
                </Label>
                <Input
                  id="full_name"
                  value={fullName}
                  onChange={handleChange(setFullName)}
                  placeholder="Sarah Chen"
                  autoComplete="name"
                  className="border-[#E8DDC8] bg-cream/50 focus-visible:ring-terracotta"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-charcoal">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={handleChange(setEmail)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="border-[#E8DDC8] bg-cream/50 focus-visible:ring-terracotta"
                />
                <p className="text-xs text-soft-brown">
                  Used to sign in. Changing this may require verifying the new address.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-charcoal">
                  Phone number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={handleChange(setPhone)}
                  placeholder="+1 (555) 123-4567"
                  autoComplete="tel"
                  className="border-[#E8DDC8] bg-cream/50 focus-visible:ring-terracotta"
                />
              </div>
            </div>
          </section>

          <div className="flex items-center gap-3">
            <Button
              type="submit"
              disabled={saving || !dirty}
              className="bg-terracotta hover:bg-terracotta/90 text-white disabled:opacity-40"
            >
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving…
                </>
              ) : (
                "Save changes"
              )}
            </Button>
            {dirty && !saving && (
              <span className="text-xs text-soft-brown">You have unsaved changes</span>
            )}
          </div>
        </form>
      )}
    </HearthShell>
  );
}
