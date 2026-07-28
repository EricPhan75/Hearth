import { Calendar, HardDrive } from "lucide-react";
import { useIntegrationStatus } from "@/hooks/useIntegrationStatus";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const INTEGRATIONS = [
  { key: "googlecalendar", label: "Google Calendar", Icon: Calendar },
  { key: "googledrive",    label: "Google Drive",    Icon: HardDrive },
];

const STATUS_STYLES = {
  checking:     { accent: "text-muted-foreground border-muted",                              dot: "bg-muted-foreground" },
  connected:    { accent: "text-emerald-500 border-emerald-500/40 hover:bg-emerald-500/10", dot: "bg-emerald-500" },
  disconnected: { accent: "text-red-500 border-red-500/40 hover:bg-red-500/10",             dot: "bg-red-500" },
  unconfigured: { accent: "text-muted-foreground border-muted hover:bg-muted/20",           dot: "bg-muted-foreground/50" },
};

const STATUS_LABELS = {
  checking:     (label) => `Checking ${label}`,
  connected:    (label) => `${label} is connected`,
  disconnected: (label) => `${label} is not connected`,
  unconfigured: (label) => `${label} not set up`,
};

function IntegrationIcon({ integration, status }) {
  const { label, Icon } = integration;
  const { accent, dot } = STATUS_STYLES[status] ?? STATUS_STYLES.unconfigured;
  const tooltipText = (STATUS_LABELS[status] ?? STATUS_LABELS.unconfigured)(label);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          className={`relative flex items-center justify-center h-8 w-8 rounded-md border transition-colors focus:outline-none ${accent}`}
          tabIndex={0}
        >
          <Icon className="h-4 w-4" />
          <span className={`absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full border border-background ${dot}`} />
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        <p>{tooltipText}</p>
      </TooltipContent>
    </Tooltip>
  );
}

export default function IntegrationStatusBar() {
  const { statuses } = useIntegrationStatus(INTEGRATIONS.map((i) => i.key));

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex items-center gap-2">
        {INTEGRATIONS.map((integration) => (
          <IntegrationIcon
            key={integration.key}
            integration={integration}
            status={statuses[integration.key]}
          />
        ))}
      </div>
    </TooltipProvider>
  );
}
