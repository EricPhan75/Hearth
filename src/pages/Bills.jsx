import { useState } from "react";
import { BILLS, MEMBERS } from "@/lib/hearthData";
import RoomScene from "@/components/hearth/RoomScene";
import BillsRoomBg from "@/components/hearth/rooms/BillsRoomBg";
import Avatar from "@/components/hearth/Avatar";
import { Check, Receipt, Plus } from "lucide-react";

export default function Bills() {
  const [paidExtra, setPaidExtra] = useState({});
  const togglePaid = (id) => setPaidExtra((p) => ({ ...p, [id]: !p[id] }));

  const pending = BILLS.filter((b) => b.status === "pending" && !paidExtra[b.id]);
  const paid = BILLS.filter((b) => b.status === "paid" || paidExtra[b.id]);

  const tally = {};
  pending.forEach((b) => {
    Object.entries(b.owes).forEach(([who, amt]) => {
      tally[who] = (tally[who] || 0) + amt;
      tally[b.paidBy] = (tally[b.paidBy] || 0) - amt;
    });
  });

  const owedEntries = Object.entries(tally).filter(([, v]) => v > 0.01);
  const allSquare = owedEntries.length === 0;

  const addBillButton = (
    <button
      onClick={() => window.dispatchEvent(new CustomEvent("ember-ask", { detail: "Add a new bill" }))}
      className="btn-chunky btn-chunky-primary flex items-center gap-1.5 shrink-0"
      style={{ fontSize: 13 }}
    >
      <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
      add a bill
    </button>
  );

  return (
    <RoomScene
      background={<BillsRoomBg />}
      roomName="the kitchen counter"
      subtitle={`${pending.length} pending · ${paid.length} settled`}
      greeting={
        allSquare
          ? "all square! nothing owed right now."
          : `let's sort out who owes who. ${pending.length} pending bill${pending.length !== 1 ? "s" : ""}.`
      }
      quickReplies={[
        { id: "split", label: "split the hydro 50/50", onClick: () => window.dispatchEvent(new CustomEvent("ember-ask", { detail: "Split last month's hydro 50/50" })) },
        { id: "vet", label: "vet spend last year?", onClick: () => window.dispatchEvent(new CustomEvent("ember-ask", { detail: "How much did we spend on vet bills last year?" })) },
        { id: "owes", label: "who owes me?", onClick: () => window.dispatchEvent(new CustomEvent("ember-ask", { detail: "Who owes me money this month?" })) },
      ]}
      panelTitle="🧾 Bills & Splits"
      panelSubtitle="who paid · who owes"
      accent="#C5705D"
      headerRight={addBillButton}
    >
      {/* Running tally header card */}
      <div
        className="mb-4 p-4 text-white"
        style={{
          background: "linear-gradient(135deg, #C5705D, #B25E4D)",
          borderRadius: "20px",
          border: "2.5px solid #7A3525",
          boxShadow: "0 4px 0 #7A3525, 0 8px 16px -4px rgba(122, 53, 37, 0.4)",
        }}
      >
        <div className="font-hand text-base opacity-90">running tally</div>
        <div className="space-y-1.5 mt-2">
          {owedEntries.map(([who, amt]) => {
            const m = MEMBERS.find((mm) => mm.id === who);
            return (
              <div key={who} className="flex items-center gap-2.5">
                <Avatar member={m} size={32} />
                <div className="flex-1 text-sm">
                  <span className="font-semibold">{m.name.split(" ")[0]}</span> owes the household
                </div>
                <div className="font-serif text-xl font-semibold">${amt.toFixed(2)}</div>
              </div>
            );
          })}
          {allSquare && <div className="font-hand text-lg">all square ✨ nothing owed.</div>}
        </div>
      </div>

      {/* Pending */}
      <div className="mb-4">
        <h3 className="font-serif text-lg font-semibold text-charcoal mb-2">Pending</h3>
        <div className="space-y-1.5">
          {pending.map((bill) => {
            const payer = MEMBERS.find((m) => m.id === bill.paidBy);
            return (
              <div
                key={bill.id}
                className="flex items-center gap-3 p-3"
                style={{
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  border: "2.5px solid #5A4530",
                  boxShadow: "0 3px 0 #5A4530",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "#F5EBD8", border: "2px solid #5A4530" }}
                >
                  <Receipt className="w-4 h-4 text-terracotta" strokeWidth={2.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-serif font-semibold text-charcoal text-sm">{bill.title}</div>
                  <div className="text-[11px] text-soft-brown">
                    {payer?.name.split(" ")[0]} paid · split {bill.split}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-serif text-base font-semibold text-charcoal">${bill.amount.toFixed(2)}</div>
                  <button
                    onClick={() => togglePaid(bill.id)}
                    className="btn-chunky btn-chunky-sage mt-1"
                    style={{ fontSize: 10, padding: "3px 8px" }}
                  >
                    mark paid
                  </button>
                </div>
              </div>
            );
          })}
          {pending.length === 0 && (
            <div className="text-center py-4 font-hand text-lg text-soft-brown">
              no pending bills · cozy 🌿
            </div>
          )}
        </div>
      </div>

      {paid.length > 0 && (
        <div>
          <h3 className="font-serif text-lg font-semibold text-charcoal mb-2">History</h3>
          <div className="space-y-1.5">
            {paid.map((bill) => {
              const payer = MEMBERS.find((m) => m.id === bill.paidBy);
              return (
                <div
                  key={bill.id}
                  className="flex items-center gap-3 p-2.5 opacity-80"
                  style={{
                    background: "rgba(255, 255, 255, 0.6)",
                    borderRadius: "14px",
                    border: "2px solid #5A4530",
                  }}
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "rgba(107, 142, 90, 0.25)", border: "1.5px solid #6B8E5A" }}
                  >
                    <Check className="w-3.5 h-3.5 text-sage" strokeWidth={3} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-charcoal text-xs">{bill.title}</div>
                    <div className="text-[10px] text-soft-brown">
                      {payer?.name.split(" ")[0]} · {bill.date}
                    </div>
                  </div>
                  <div className="text-xs text-soft-brown">${bill.amount.toFixed(2)}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </RoomScene>
  );
}
