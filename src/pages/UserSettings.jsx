import { useState } from "react";
import { Calendar, HardDrive, Loader2 } from "lucide-react";
import { toast } from "sonner";
import HearthShell from "@/components/hearth/HearthShell";
import ReturnHomeButton from "@/components/hearth/ReturnHomeButton";
import { Button } from "@/components/ui/button";
import { base44 } from "@/api/base44Client";
import { useIntegrationStatus, setConnected, markOAuthPending } from "@/hooks/useIntegrationStatus";
import { CONNECTOR_IDS } from "@/lib/connectors";

const INTEGRATIONS = [
  { key: "googlecalendar", label: "Google Calendar", Icon: Calendar },
  { key: "googledrive",    label: "Google Drive",    Icon: HardDrive },
];

function IntegrationRow({ integration, status, onRecheck }) {
  const { key, label, Icon } = integration;
  const [busy, setBusy] = useState(false);

  const isChecking      = status === "checking";
  const isConnected     = status === "connected";
  const isUnconfigured  = status === "unconfigured";

  async function connect() {
    setBusy(true);
    try {
      const redirectUrl = await base44.connectors.connectAppUser(CONNECTOR_IDS[key]);
      markOAuthPending(key); // detect return after OAuth completes
      window.location.href = redirectUrl;
    } catch {
      toast.error(`Could not connect ${label}. Please try again.`);
      setBusy(false);
    }
  }

  async function disconnect() {
    setBusy(true);
    try {
      await base44.connectors.disconnectAppUser(CONNECTOR_IDS[key]);
      setConnected(key, false);
      await onRecheck(key);
    } catch {
      toast.error(`Could not disconnect ${label}. Please try again.`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex items-center justify-between py-4 border-b border-[#E8DDC8] last:border-0">
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5 text-soft-brown" />
        <span className="text-sm font-medium text-charcoal">{label}</span>
        {isChecking && <Loader2 className="h-3.5 w-3.5 animate-spin text-soft-brown" />}
        {!isChecking && (
          <span className={`text-xs font-medium ${
            isUnconfigured ? "text-muted-foreground" :
            isConnected    ? "text-sage" : "text-terracotta"
          }`}>
            {isUnconfigured ? "Not set up" : isConnected ? "Connected" : "Not connected"}
          </span>
        )}
      </div>

      {isUnconfigured ? (
        <span className="text-xs text-muted-foreground italic">
          Configure connector in Base44 workspace
        </span>
      ) : (
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            disabled={isChecking || isConnected || busy}
            onClick={connect}
            className="border-[#E8DDC8] text-charcoal hover:bg-beige"
          >
            Connect
          </Button>
          <Button
            size="sm"
            disabled={isChecking || !isConnected || busy}
            onClick={disconnect}
            className="bg-terracotta hover:bg-terracotta/90 text-white disabled:opacity-40"
          >
            Disconnect
          </Button>
        </div>
      )}
    </div>
  );
}

export default function UserSettings() {
  const { statuses, recheck } = useIntegrationStatus(INTEGRATIONS.map((i) => i.key));

  return (
    <HearthShell>
      <ReturnHomeButton className="mb-4" />
      <div className="mb-6">
        <div className="font-hand text-xl text-terracotta">manage your account ✨</div>
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-charcoal mt-1">Account Settings</h1>
      </div>

      <section className="bg-white rounded-2xl border border-[#E8DDC8] cozy-shadow p-5 mb-6">
        <h2 className="font-serif text-lg font-semibold text-charcoal mb-1">Integrations</h2>
        <p className="text-sm text-soft-brown mb-4">
          Connect your Google services to enable calendar and file features.
        </p>
        {INTEGRATIONS.map((integration) => (
          <IntegrationRow
            key={integration.key}
            integration={integration}
            status={statuses[integration.key]}
            onRecheck={recheck}
          />
        ))}
      </section>
    </HearthShell>
  );
}
