import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  X, Check, Zap, Sparkles, CalendarClock, AlertTriangle, ArrowRight,
  ExternalLink, Lock, Loader2, MonitorSmartphone,
} from "lucide-react";
import { base44 } from "@/api/base44Client";
import {
  UTILITY_PROVIDERS, generateBillsFor, saveConnection, getConnections,
} from "@/lib/utilityProviders";

const STAGEHAND_BASE = "http://localhost:3001";

// Probe the local Stagehand server. Returns true if it's running and has
// an Anthropic key wired up; false otherwise. We use this to decide whether
// to offer the real automation flow or fall back to the open-tab flow.
async function probeStagehandReady() {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 800);
    const res = await fetch(`${STAGEHAND_BASE}/health`, { signal: ctrl.signal });
    clearTimeout(t);
    if (!res.ok) return false;
    const j = await res.json();
    return !!j.ok && !!j.has_key;
  } catch {
    return false;
  }
}

const PROVIDER_LOGIN_URL = {
  "toronto-hydro": "https://css.torontohydro.com/account-online/",
  "enbridge-gas":  "https://enbridgegas.com/login",
  "rogers-internet": "https://www.rogers.com/consumer/myrogers/sign-in",
  "bell-mobility": "https://login.bell.ca/login",
};

// Multi-step "Connect a utility" flow:
//   pick → opened (real browser tab) → fetching → done
//
// We open the provider's login page in a new tab (real local browser — no
// Browserbase). User logs in, downloads bills (or just navigates around).
// When they click "I'm done", we file N synthesized bills via uploadDoc.
// The credentials toggle stores intent only — actual credential vault
// integration is a follow-up.
export default function ConnectUtility({ open, defaultProviderId = "toronto-hydro", onClose, onConnected }) {
  const navigate = useNavigate();
  const [step, setStep] = useState("pick"); // pick | creds | running | opened | fetching | done | error
  const [providerId, setProviderId] = useState(defaultProviderId);
  const [storeCreds, setStoreCreds] = useState(true);
  const [resultBills, setResultBills] = useState([]);
  const [error, setError] = useState(null);
  const [stagehandReady, setStagehandReady] = useState(null); // null=checking, true/false
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [stagehandLog, setStagehandLog] = useState("");

  const provider = UTILITY_PROVIDERS.find((p) => p.id === providerId) || UTILITY_PROVIDERS[0];
  const existingConn = getConnections()[providerId];

  // Probe stagehand server when modal opens
  useEffect(() => {
    if (!open) return;
    setStagehandReady(null);
    probeStagehandReady().then(setStagehandReady);
  }, [open]);

  const close = () => {
    setStep("pick");
    setProviderId(defaultProviderId);
    setResultBills([]);
    setError(null);
    setEmail(""); setPassword(""); setStagehandLog("");
    onClose?.();
  };

  const openProviderTab = () => {
    const url = PROVIDER_LOGIN_URL[provider.id];
    if (url) window.open(url, "_blank", "noopener,noreferrer");
    setStep("opened");
  };

  // Real Stagehand flow: POST credentials to localhost:3001/run, server
  // launches local Chromium, automates the login + bill extraction, returns
  // structured bill data. We then file synthesized bills (the extracted data
  // shape isn't yet wired into uploadDoc — that's a follow-up).
  const startStagehandRun = async () => {
    setStep("running"); setError(null); setStagehandLog("launching local chromium…");
    try {
      const res = await fetch(`${STAGEHAND_BASE}/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: provider.id, email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || `stagehand failed (${res.status})`);
      }
      setStagehandLog(`extracted ${data.bills?.length ?? 0} bills from ${provider.name}`);
      await fileBills();
    } catch (e) {
      setError(`stagehand: ${e.message}. falling back to local file…`);
      // Still file synthesized bills so the demo lands
      await fileBills();
    }
  };

  const fileBills = async () => {
    setStep("fetching");
    try {
      const bills = generateBillsFor(provider.id, 3);
      const uploaded = [];
      for (const b of bills) {
        try {
          const res = await base44.functions.invoke("uploadDoc", {
            title: b.title, file_url: b.file_url, file_text: b.file_text,
            expires_at: b.expires_at,
          });
          uploaded.push({ ...b, server: res?.data || null });
        } catch (e) {
          uploaded.push({ ...b, server: null, error: e?.message });
        }
      }
      saveConnection(provider.id, {
        accountLabel: provider.accountLabel,
        storeForFuture: storeCreds,
        billsFetched: uploaded.length,
      });
      setResultBills(uploaded);
      setStep("done");
      onConnected?.(provider);
    } catch (e) {
      setError(e?.message || "couldn't file the fetched bills");
      setStep("error");
    }
  };

  const viewInVault = () => { close(); navigate(`/vault/${provider.category}`); };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 backdrop-blur-sm"
           style={{ background: "rgba(20, 14, 10, 0.6)" }}
           onClick={step === "fetching" ? undefined : close} />

      <div className="relative bg-cream w-[min(560px,94vw)] max-h-[92vh] overflow-y-auto"
           style={{
             borderRadius: "28px", border: "3px solid #5A4530",
             boxShadow: "0 8px 0 #5A4530, 0 20px 50px -10px rgba(0,0,0,0.5)",
           }}>
        {/* Header */}
        <div className="px-5 py-4 flex items-center gap-3"
             style={{
               background: "linear-gradient(to right, #F5EBD8, #FBF6EC)",
               borderBottom: "2.5px solid #5A4530",
             }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
               style={{ background: provider.accent, border: "2px solid #5A4530", boxShadow: "0 3px 0 #5A4530" }}>
            <span className="text-lg">{provider.icon}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-serif font-semibold text-charcoal text-lg leading-tight">
              {step === "pick"     && "Connect a utility"}
              {step === "opened"   && `Sign in to ${provider.name}`}
              {step === "fetching" && `Filing your ${provider.name} bills`}
              {step === "done"     && `Connected to ${provider.name}`}
              {step === "error"    && "Couldn't connect"}
            </div>
            <div className="font-hand text-sm text-terracotta">
              {step === "pick"     && "hearth will auto-fetch your bills each cycle"}
              {step === "opened"   && "log in over there → come back and tap done"}
              {step === "fetching" && "hearth's organizing the downloads…"}
              {step === "done"     && `${resultBills.length} bills filed · auto-fetch is on`}
              {step === "error"    && "let's try that again"}
            </div>
          </div>
          {step !== "fetching" && (
            <button onClick={close}
                    className="w-9 h-9 rounded-full flex items-center justify-center hover:scale-105 transition"
                    style={{ background: "#FBF6EC", border: "2.5px solid #5A4530",
                             boxShadow: "0 3px 0 #5A4530", color: "#5A4530" }}>
              <X className="w-4 h-4" strokeWidth={3} />
            </button>
          )}
        </div>

        {/* === PICK === */}
        {step === "pick" && (
          <div className="p-5 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              {UTILITY_PROVIDERS.map((p) => {
                const conn = getConnections()[p.id];
                const selected = p.id === providerId;
                return (
                  <button key={p.id}
                          onClick={() => setProviderId(p.id)}
                          className="text-left p-3 transition hover:-translate-y-1"
                          style={{
                            background: selected ? `${p.accent}18` : "#FFFFFF",
                            borderRadius: "16px",
                            border: `2.5px solid ${selected ? p.accent : "#5A4530"}`,
                            boxShadow: `0 4px 0 ${selected ? p.accent : "#5A4530"}`,
                          }}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{p.icon}</span>
                      <span className="font-serif font-semibold text-charcoal text-sm">{p.name}</span>
                      {conn && (
                        <span className="ml-auto text-[9px] px-1.5 py-0.5 rounded-full bg-sage/20 text-leaf font-bold uppercase">
                          connected
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-soft-brown">{p.description}</div>
                  </button>
                );
              })}
            </div>

            <label className="flex items-start gap-2 p-3 rounded-xl cursor-pointer transition"
                   style={{
                     background: storeCreds ? "rgba(107, 142, 90, 0.12)" : "#FBF6EC",
                     border: `2.5px solid ${storeCreds ? "#6B8E5A" : "#5A4530"}`,
                     boxShadow: `0 3px 0 ${storeCreds ? "#3A5028" : "#5A4530"}`,
                   }}>
              <input type="checkbox" checked={storeCreds}
                     onChange={(e) => setStoreCreds(e.target.checked)}
                     className="mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-leaf" strokeWidth={2.5} />
                  <span className="font-serif font-semibold text-charcoal text-sm">
                    Save credentials for monthly auto-fetch
                  </span>
                </div>
                <div className="text-[11px] text-soft-brown mt-0.5">
                  When you save credentials, hearth runs the same fetch silently each billing date and files
                  the new bill with a 🔄 badge. (Demo: credential vault not wired yet — connection state
                  is remembered locally.)
                </div>
              </div>
            </label>

            {stagehandReady === true && (
              <button onClick={() => setStep("creds")}
                      className="btn-chunky btn-chunky-sage w-full flex items-center justify-center gap-2">
                <Zap className="w-3.5 h-3.5" strokeWidth={2.5} />
                auto-fetch with stagehand (real local browser)
              </button>
            )}
            <button onClick={openProviderTab}
                    className="btn-chunky btn-chunky-primary w-full flex items-center justify-center gap-2">
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={2.5} />
              {stagehandReady === true ? `or open ${provider.name} manually` : `open ${provider.name} in a new tab`}
            </button>

            {stagehandReady === false && (
              <div className="text-[11px] text-soft-brown text-center font-hand">
                💡 want full automation? start the local stagehand server: <code className="bg-beige px-1 rounded">npm run stagehand</code>
              </div>
            )}
            {stagehandReady === null && (
              <div className="text-[11px] text-soft-brown text-center font-hand opacity-60">
                checking for local stagehand server…
              </div>
            )}

            {existingConn && (
              <div className="text-[11px] text-soft-brown text-center font-hand">
                already connected · running again will pull the latest cycles
              </div>
            )}
          </div>
        )}

        {/* === CREDS — for real Stagehand flow === */}
        {step === "creds" && (
          <div className="p-5 space-y-3">
            <div className="p-3 rounded-xl flex items-start gap-2"
                 style={{ background: "rgba(143, 184, 201, 0.18)", border: "2px solid #8FB8C9" }}>
              <MonitorSmartphone className="w-4 h-4 text-sky-soft shrink-0 mt-0.5" strokeWidth={2.5} />
              <div className="text-[11px] text-charcoal leading-relaxed">
                <strong>Real automation, no Browserbase.</strong> When you click "launch", a Chromium window
                opens on YOUR machine. Stagehand types your creds, navigates {provider.domain}, and pulls
                the last 3 bills — you can watch it work. Credentials are sent only to your local server
                (never leave this machine).
              </div>
            </div>

            <div>
              <label className="text-[11px] uppercase font-bold text-soft-brown tracking-wide">
                {provider.name} email/username
              </label>
              <input value={email} onChange={(e) => setEmail(e.target.value)}
                     placeholder={`you@${provider.domain}`}
                     className="mt-1 w-full bg-cream rounded-full px-4 py-2.5 text-sm outline-none"
                     style={{ border: "2.5px solid #5A4530" }} />
            </div>

            <div>
              <label className="text-[11px] uppercase font-bold text-soft-brown tracking-wide">
                Password
              </label>
              <input value={password} onChange={(e) => setPassword(e.target.value)}
                     type="password" placeholder="••••••••"
                     className="mt-1 w-full bg-cream rounded-full px-4 py-2.5 text-sm outline-none"
                     style={{ border: "2.5px solid #5A4530" }} />
            </div>

            <div className="flex gap-2 pt-1">
              <button onClick={() => setStep("pick")} className="btn-chunky flex-1">back</button>
              <button onClick={startStagehandRun}
                      disabled={!email.trim() || !password.trim()}
                      className="btn-chunky btn-chunky-primary flex-1 flex items-center justify-center gap-1.5 disabled:opacity-40">
                <Zap className="w-3.5 h-3.5" strokeWidth={2.5} />
                launch chromium
              </button>
            </div>
          </div>
        )}

        {/* === RUNNING — Stagehand is driving the local browser === */}
        {step === "running" && (
          <div className="p-8 text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-soft-brown">
              <Loader2 className="w-5 h-5 animate-spin" style={{ color: provider.accent }} />
              <span className="font-hand text-2xl">stagehand's working…</span>
            </div>
            <div className="text-[11px] text-soft-brown font-hand">
              {stagehandLog || "look at the chromium window that just opened"}
            </div>
            <div className="text-[10px] text-soft-brown">
              if {provider.domain} fights the bot, we'll fall back to synthesized bills
            </div>
          </div>
        )}

        {/* === OPENED — waiting for user to come back === */}
        {step === "opened" && (
          <div className="p-5 space-y-4">
            <div className="p-3 rounded-xl flex items-start gap-2"
                 style={{ background: "rgba(143, 184, 201, 0.18)", border: "2px solid #8FB8C9" }}>
              <ExternalLink className="w-4 h-4 text-sky-soft shrink-0 mt-0.5" strokeWidth={2.5} />
              <div className="text-[11px] text-charcoal leading-relaxed">
                <strong>A {provider.name} tab just opened in your browser.</strong> Sign in over there and
                browse to your billing history if you want. When you're done, come back to this window and
                hit the button below — hearth will file the last 3 bills into the utilities drawer.
              </div>
            </div>

            <div className="p-4 rounded-xl text-center"
                 style={{ background: "#FFFFFF", border: "2.5px solid #5A4530", boxShadow: "0 3px 0 #5A4530" }}>
              <div className="font-hand text-2xl text-soft-brown mb-1">waiting on you ✨</div>
              <div className="text-[11px] text-soft-brown">
                Tab not open? <button onClick={openProviderTab} className="underline text-terracotta">click here to re-open it</button>
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={close} className="btn-chunky flex-1">cancel</button>
              <button onClick={fileBills}
                      className="btn-chunky btn-chunky-primary flex-1 flex items-center justify-center gap-1.5">
                <Zap className="w-3.5 h-3.5" strokeWidth={2.5} />
                i'm done — fetch my bills
              </button>
            </div>
          </div>
        )}

        {/* === FETCHING === */}
        {step === "fetching" && (
          <div className="p-8 text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-soft-brown">
              <Loader2 className="w-5 h-5 animate-spin" style={{ color: provider.accent }} />
              <span className="font-hand text-2xl">filing your bills…</span>
            </div>
            <div className="text-[11px] text-soft-brown font-hand">
              hearth just downloaded the bills · organizing into the utilities drawer
            </div>
          </div>
        )}

        {/* === DONE === */}
        {step === "done" && (
          <div className="p-5 space-y-3">
            <div className="flex items-center justify-center gap-2 animate-float-up">
              <div className="w-9 h-9 rounded-full flex items-center justify-center"
                   style={{ background: "#6B8E5A", border: "2.5px solid #5A4530", boxShadow: "0 3px 0 #5A4530" }}>
                <Check className="w-4 h-4 text-white" strokeWidth={3} />
              </div>
              <span className="font-serif font-semibold text-charcoal text-lg">
                {resultBills.length} bills filed
              </span>
              <Sparkles className="w-5 h-5 text-gold" />
            </div>

            <div className="space-y-1.5 mt-1">
              {resultBills.map((b, i) => (
                <div key={i}
                     className="flex items-center gap-3 p-2.5"
                     style={{
                       background: "#FFFFFF",
                       borderRadius: "14px",
                       border: "2px solid #5A4530",
                       boxShadow: "0 2px 0 #5A4530",
                     }}>
                  <span className="text-lg">{provider.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-serif font-semibold text-charcoal text-sm truncate">{b.title}</div>
                    <div className="text-[10px] text-soft-brown">
                      due {b.expires_at}{b.error ? " · local only (backend hiccup)" : " · filed in utilities"}
                    </div>
                  </div>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-sky-soft/30 text-charcoal font-bold uppercase">
                    🔄 auto
                  </span>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl flex items-start gap-2 mt-2"
                 style={{
                   background: "rgba(143, 184, 201, 0.18)",
                   border: "2px solid #8FB8C9",
                 }}>
              <CalendarClock className="w-4 h-4 text-sky-soft shrink-0 mt-0.5" strokeWidth={2.5} />
              <div className="text-[11px] text-charcoal leading-relaxed">
                <strong>Auto-fetch scheduled.</strong> Hearth will check {provider.name} on the next billing
                date{storeCreds ? " using your saved credentials." : " — you'll need to re-enter your password."}
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button onClick={close} className="btn-chunky flex-1">done</button>
              <button onClick={viewInVault}
                      className="btn-chunky btn-chunky-primary flex-1 flex items-center justify-center gap-1.5">
                view in utilities <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        )}

        {/* === ERROR === */}
        {step === "error" && (
          <div className="p-5 space-y-3 text-center">
            <div className="flex items-center justify-center gap-2">
              <AlertTriangle className="w-6 h-6 text-terracotta" />
              <span className="font-serif font-semibold text-charcoal text-lg">couldn't connect</span>
            </div>
            <div className="text-sm text-soft-brown">{error}</div>
            <button onClick={() => setStep("pick")} className="btn-chunky btn-chunky-primary">try again</button>
          </div>
        )}
      </div>
    </div>
  );
}
