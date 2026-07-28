import { useState } from "react";
import { Plus, UserPlus, X } from "lucide-react";
import { toast } from "sonner";
import HearthShell from "@/components/hearth/HearthShell";
import ReturnHomeButton from "@/components/hearth/ReturnHomeButton";
import NeighborhoodStreet from "@/components/hearth/NeighborhoodStreet";
import { useNeighborhoodFriends } from "@/hooks/useNeighborhoodFriends";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export default function NeighborhoodTeaser() {
  const { friends, addFriend, removeFriend } = useNeighborhoodFriends();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [friendName, setFriendName] = useState("");
  const [householdName, setHouseholdName] = useState("");
  const [address, setAddress] = useState("");

  function resetForm() {
    setFriendName("");
    setHouseholdName("");
    setAddress("");
  }

  function handleAddFriend(e) {
    e.preventDefault();
    const ok = addFriend({ friendName, householdName, address });
    if (!ok) {
      toast.error("Add a friend name and their household name.");
      return;
    }
    toast.success(`${friendName.trim()} joined the neighborhood!`);
    resetForm();
    setDialogOpen(false);
  }

  return (
    <HearthShell>
      <ReturnHomeButton className="mb-4" />

      <div className="mb-4">
        <div className="font-hand text-xl text-terracotta">your street ✨</div>
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-charcoal mt-1">Neighborhood</h1>
        <p className="text-sm text-soft-brown mt-1 max-w-xl">
          Friends who share a household show up as cozy homes next to yours. Scroll the street to visit everyone.
        </p>
      </div>

      <section className="bg-white rounded-2xl border border-[#E8DDC8] cozy-shadow p-5 mb-6">
        <button
          type="button"
          onClick={() => setDialogOpen(true)}
          className="btn-chunky btn-chunky-primary w-full flex items-center justify-center gap-2"
        >
          <UserPlus className="w-4 h-4" strokeWidth={2.5} />
          add a friend
        </button>

        <div className="mt-4">
          <h2 className="font-serif text-sm font-semibold text-charcoal mb-2">
            Your friends {friends.length > 0 && `(${friends.length})`}
          </h2>

          {friends.length === 0 ? (
            <p className="text-sm text-soft-brown py-2">
              No neighbors yet — add a friend and their home will appear on the street.
            </p>
          ) : (
            <ul className="space-y-2">
              {friends.map((friend) => (
                <li
                  key={friend.id}
                  className="flex items-start gap-3 rounded-xl border border-[#E8DDC8] bg-cream/40 px-3 py-2.5"
                >
                  <div
                    className="w-9 h-9 rounded-lg shrink-0 mt-0.5 border-2 border-[#5A4530]/20"
                    style={{ background: friend.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-charcoal">{friend.friendName}</p>
                    <p className="text-xs text-soft-brown truncate">{friend.householdName}</p>
                    {friend.address && (
                      <p className="text-[11px] text-soft-brown/90 mt-0.5 truncate">{friend.address}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFriend(friend.id)}
                    className="p-1.5 rounded-full text-soft-brown hover:text-terracotta hover:bg-beige transition shrink-0"
                    title={`Remove ${friend.friendName}`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <NeighborhoodStreet friends={friends} />

      <div className="mt-6 bg-white rounded-2xl p-5 cozy-shadow border border-[#E8DDC8]">
        <div className="font-hand text-xl text-terracotta mb-2">the dopamine loop</div>
        <p className="text-sm text-charcoal leading-relaxed">
          doing real adulting in your vault makes your virtual home cozier. pay your hydro bill on time → a new flower in
          your garden. stay on top of renewals → your chimney glows brighter. host a dinner → wind chimes appear on the
          porch.
        </p>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="border-[#E8DDC8] bg-cream sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-charcoal">Add a friend</DialogTitle>
            <DialogDescription className="text-soft-brown">
              They&apos;ll get a house on your street for each household they&apos;re part of.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddFriend} className="space-y-4 pt-1">
            <div className="space-y-2">
              <Label htmlFor="friend_name">Friend&apos;s name</Label>
              <Input
                id="friend_name"
                value={friendName}
                onChange={(e) => setFriendName(e.target.value)}
                placeholder="Jamie"
                className="border-[#E8DDC8] bg-white"
                autoFocus
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="household_name">Their household</Label>
              <Input
                id="household_name"
                value={householdName}
                onChange={(e) => setHouseholdName(e.target.value)}
                placeholder="Alex & Jamie's"
                className="border-[#E8DDC8] bg-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="friend_address">Street / note (optional)</Label>
              <Input
                id="friend_address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="18 Oak Ave · garden in bloom"
                className="border-[#E8DDC8] bg-white"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-terracotta hover:bg-terracotta/90 text-white flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add to neighborhood
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </HearthShell>
  );
}
