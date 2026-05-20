import { useState } from "react";
import Icon from "@/components/ui/icon";

const ALERT_LEVELS = {
  advisory: {
    label: "Advisory",
    color: "#F59E0B",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/40",
    badge: "bg-yellow-500 text-black",
    dot: "bg-yellow-400",
    glow: "shadow-yellow-500/20",
    icon: "Info",
  },
  watch: {
    label: "Watch",
    color: "#F97316",
    bg: "bg-orange-500/10",
    border: "border-orange-500/40",
    badge: "bg-orange-500 text-white",
    dot: "bg-orange-400",
    glow: "shadow-orange-500/20",
    icon: "Eye",
  },
  warning: {
    label: "Warning",
    color: "#EF4444",
    bg: "bg-red-500/10",
    border: "border-red-500/40",
    badge: "bg-red-500 text-white",
    dot: "bg-red-400",
    glow: "shadow-red-500/30",
    icon: "AlertTriangle",
  },
  emergency: {
    label: "Emergency",
    color: "#DC2626",
    bg: "bg-red-700/15",
    border: "border-red-600/60",
    badge: "bg-red-600 text-white",
    dot: "bg-red-500",
    glow: "shadow-red-600/40",
    icon: "Siren",
  },
};

const ALERTS = [
  {
    id: 1,
    level: "emergency",
    title: "Tornado Warning",
    region: "Hamilton, ON",
    time: "2 min ago",
    description:
      "A tornado has been confirmed near Hamilton. Take shelter immediately in the lowest level of a sturdy building away from windows.",
    expires: "6:45 PM EDT",
  },
  {
    id: 2,
    level: "warning",
    title: "Severe Thunderstorm Warning",
    region: "Toronto & GTA",
    time: "18 min ago",
    description:
      "Severe thunderstorms with winds up to 100 km/h, large hail, and heavy rain are expected. Stay indoors.",
    expires: "9:00 PM EDT",
  },
  {
    id: 3,
    level: "watch",
    title: "Flash Flood Watch",
    region: "Ottawa Valley",
    time: "45 min ago",
    description:
      "Conditions are favourable for flash flooding in low-lying areas. Monitor local waterways and be prepared to act.",
    expires: "Tomorrow 8:00 AM",
  },
  {
    id: 4,
    level: "advisory",
    title: "Wind Advisory",
    region: "Lake Erie Shoreline",
    time: "1 hr ago",
    description:
      "Sustained winds of 50–65 km/h with gusts to 80 km/h are expected. Secure outdoor objects and use caution while driving.",
    expires: "11:00 PM EDT",
  },
  {
    id: 5,
    level: "advisory",
    title: "Air Quality Statement",
    region: "Windsor–Essex",
    time: "2 hrs ago",
    description:
      "Elevated levels of ground-level ozone may affect sensitive groups. Reduce time outdoors during afternoon hours.",
    expires: "Tomorrow 6:00 PM",
  },
];

const HISTORY = [
  { date: "May 18, 2026", title: "Heat Warning — Southern Ontario", level: "warning", resolved: true },
  { date: "May 15, 2026", title: "Winter Storm Warning — Northern Ontario", level: "warning", resolved: true },
  { date: "May 10, 2026", title: "Tornado Watch — Niagara Region", level: "watch", resolved: true },
  { date: "May 6, 2026", title: "Fog Advisory — Greater Toronto Area", level: "advisory", resolved: true },
  { date: "Apr 29, 2026", title: "Tornado Emergency — Barrie, ON", level: "emergency", resolved: true },
  { date: "Apr 22, 2026", title: "Freezing Rain Warning — Ottawa", level: "warning", resolved: true },
  { date: "Apr 17, 2026", title: "Wind Advisory — Eastern Ontario", level: "advisory", resolved: true },
];

const WEATHER = [
  { city: "Toronto", temp: "18°C", condition: "Thunderstorms", icon: "CloudLightning", risk: "high" },
  { city: "Ottawa", temp: "14°C", condition: "Partly Cloudy", icon: "CloudSun", risk: "low" },
  { city: "Hamilton", temp: "17°C", condition: "Severe Storm", icon: "CloudLightning", risk: "critical" },
  { city: "London", temp: "16°C", condition: "Rain", icon: "CloudRain", risk: "medium" },
  { city: "Kingston", temp: "13°C", condition: "Overcast", icon: "Cloud", risk: "low" },
  { city: "Sudbury", temp: "10°C", condition: "Wind Advisory", icon: "Wind", risk: "medium" },
];

type Section = "alerts" | "weather" | "history" | "contact";
type LevelFilter = "all" | keyof typeof ALERT_LEVELS;

export default function Index() {
  const [activeSection, setActiveSection] = useState<Section>("alerts");
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("all");
  const [expandedAlert, setExpandedAlert] = useState<number | null>(null);
  const [contactSent, setContactSent] = useState(false);

  const filteredAlerts =
    levelFilter === "all" ? ALERTS : ALERTS.filter((a) => a.level === levelFilter);

  const activeCount = ALERTS.length;
  const emergencyCount = ALERTS.filter((a) => a.level === "emergency").length;

  return (
    <div className="min-h-screen bg-background noise-overlay grid-bg">
      {/* Emergency Ticker */}
      <div className="bg-red-600 overflow-hidden border-b border-red-500/50 relative">
        <div className="flex items-center">
          <div className="flex-shrink-0 bg-red-800 px-4 py-2 flex items-center gap-2 z-10">
            <span className="blink inline-block w-2 h-2 rounded-full bg-white"></span>
            <span className="font-condensed text-white text-sm tracking-widest uppercase font-semibold">Live</span>
          </div>
          <div className="overflow-hidden flex-1">
            <div className="ticker-scroll whitespace-nowrap py-2 px-4 font-mono text-sm text-white font-medium">
              🚨 TORNADO WARNING — Hamilton &nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp; ⛈️ SEVERE THUNDERSTORM WARNING — Toronto &amp; GTA &nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp; 🌊 FLASH FLOOD WATCH — Ottawa Valley &nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp; 💨 WIND ADVISORY — Lake Erie Shoreline &nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp; 🌫️ AIR QUALITY STATEMENT — Windsor-Essex
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="w-9 h-9 bg-red-600 rounded flex items-center justify-center pulse-emergency">
                <Icon name="Shield" size={18} className="text-white" />
              </div>
              <div>
                <div className="font-condensed font-black text-xl text-white tracking-wide leading-none">
                  GURNAV<span className="text-red-500"> ALERT</span>
                </div>
                <div className="font-mono text-xs text-muted-foreground tracking-widest">ONTARIO CANADA</div>
              </div>
            </div>

            {/* Stats */}
            <div className="hidden md:flex items-center gap-6">
              <div className="text-center">
                <div className="font-condensed font-black text-2xl text-red-500 leading-none">{activeCount}</div>
                <div className="font-mono text-xs text-muted-foreground">ACTIVE</div>
              </div>
              <div className="w-px h-8 bg-border"></div>
              <div className="text-center">
                <div className="font-condensed font-black text-2xl text-orange-500 leading-none">{emergencyCount}</div>
                <div className="font-mono text-xs text-muted-foreground">EMERGENCY</div>
              </div>
              <div className="w-px h-8 bg-border"></div>
              <div className="flex items-center gap-2">
                <span className="blink inline-block w-2 h-2 rounded-full bg-green-400"></span>
                <span className="font-mono text-xs text-green-400">SYSTEM ONLINE</span>
              </div>
            </div>

            {/* Nav */}
            <nav className="flex items-center gap-1">
              {(["alerts", "weather", "history", "contact"] as Section[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setActiveSection(s)}
                  className={`font-condensed font-semibold text-sm uppercase tracking-wider px-3 py-2 rounded transition-all ${
                    activeSection === s
                      ? "bg-red-600 text-white"
                      : "text-muted-foreground hover:text-white hover:bg-accent"
                  }`}
                >
                  {s}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* ALERTS SECTION */}
        {activeSection === "alerts" && (
          <div className="fade-in-up">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="font-condensed font-black text-5xl text-white uppercase tracking-tight leading-none">
                  Active Alerts
                </h1>
                <p className="font-mono text-sm text-muted-foreground mt-1">
                  Ontario · Updated{" "}
                  {new Date().toLocaleTimeString("en-CA", { hour: "2-digit", minute: "2-digit" })} EDT
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(["all", "advisory", "watch", "warning", "emergency"] as LevelFilter[]).map((lvl) => {
                  const cfg = lvl !== "all" ? ALERT_LEVELS[lvl] : null;
                  return (
                    <button
                      key={lvl}
                      onClick={() => setLevelFilter(lvl)}
                      className={`font-condensed font-semibold text-xs uppercase tracking-wider px-3 py-1.5 rounded border transition-all ${
                        levelFilter === lvl
                          ? lvl === "all"
                            ? "bg-white text-black border-white"
                            : `${cfg!.badge} border-transparent`
                          : "border-border text-muted-foreground hover:text-white hover:border-white/30"
                      }`}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              {filteredAlerts.map((alert, i) => {
                const cfg = ALERT_LEVELS[alert.level as keyof typeof ALERT_LEVELS];
                const isExpanded = expandedAlert === alert.id;
                return (
                  <div
                    key={alert.id}
                    className={`alert-card rounded-lg border ${cfg.border} ${cfg.bg} overflow-hidden cursor-pointer ${
                      alert.level === "emergency"
                        ? "pulse-emergency shadow-lg " + cfg.glow
                        : alert.level === "warning"
                        ? "shadow-md " + cfg.glow
                        : ""
                    }`}
                    style={{ animationDelay: `${i * 0.07}s` }}
                    onClick={() => setExpandedAlert(isExpanded ? null : alert.id)}
                  >
                    <div className="p-5">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-0.5">
                          <div
                            className="w-10 h-10 rounded flex items-center justify-center"
                            style={{ backgroundColor: cfg.color + "25" }}
                          >
                            <Icon name={cfg.icon} size={20} style={{ color: cfg.color }} />
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span
                              className={`font-condensed font-semibold text-xs uppercase tracking-widest px-2 py-0.5 rounded ${cfg.badge}`}
                            >
                              {cfg.label}
                            </span>
                            <span className="font-mono text-xs text-muted-foreground">{alert.time}</span>
                            {alert.level === "emergency" && (
                              <span className="blink font-mono text-xs text-red-400 font-medium">● ACTIVE</span>
                            )}
                          </div>
                          <h3 className="font-condensed font-black text-2xl text-white leading-tight">
                            {alert.title}
                          </h3>
                          <div className="flex items-center gap-1.5 mt-1">
                            <Icon name="MapPin" size={12} className="text-muted-foreground" />
                            <span className="font-mono text-xs text-muted-foreground">{alert.region}</span>
                          </div>
                        </div>

                        <div className="flex-shrink-0">
                          <Icon
                            name={isExpanded ? "ChevronUp" : "ChevronDown"}
                            size={18}
                            className="text-muted-foreground"
                          />
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-white/10">
                          <p className="text-sm text-foreground/80 leading-relaxed mb-3">{alert.description}</p>
                          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                            <Icon name="Clock" size={12} />
                            <span>Expires: {alert.expires}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {filteredAlerts.length === 0 && (
                <div className="text-center py-20">
                  <Icon name="CheckCircle" size={48} className="text-green-500 mx-auto mb-3" />
                  <p className="font-condensed font-black text-3xl text-white">No Alerts at This Level</p>
                  <p className="font-mono text-sm text-muted-foreground mt-1">All clear for the selected filter.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* WEATHER SECTION */}
        {activeSection === "weather" && (
          <div className="fade-in-up">
            <div className="mb-8">
              <h1 className="font-condensed font-black text-5xl text-white uppercase tracking-tight leading-none">
                Weather Conditions
              </h1>
              <p className="font-mono text-sm text-muted-foreground mt-1">
                Major Ontario communities · May 20, 2026
              </p>
            </div>

            <div className="bg-red-600/15 border border-red-600/40 rounded-lg p-4 mb-6 flex items-start gap-3">
              <Icon name="AlertTriangle" size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-condensed font-bold text-lg text-red-300">Severe Weather in Effect</p>
                <p className="font-mono text-xs text-muted-foreground">
                  Tornado warning active for Hamilton region. Seek shelter immediately.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {WEATHER.map((w, i) => {
                const riskColors = {
                  critical: {
                    border: "border-red-600/60",
                    bg: "bg-red-600/10",
                    text: "text-red-400",
                    label: "CRITICAL",
                  },
                  high: {
                    border: "border-orange-500/50",
                    bg: "bg-orange-500/10",
                    text: "text-orange-400",
                    label: "HIGH RISK",
                  },
                  medium: {
                    border: "border-yellow-500/40",
                    bg: "bg-yellow-500/10",
                    text: "text-yellow-400",
                    label: "MODERATE",
                  },
                  low: {
                    border: "border-border",
                    bg: "bg-card",
                    text: "text-green-400",
                    label: "LOW RISK",
                  },
                };
                const risk = riskColors[w.risk as keyof typeof riskColors];
                return (
                  <div
                    key={w.city}
                    className={`rounded-lg border ${risk.border} ${risk.bg} p-5 alert-card`}
                    style={{ animationDelay: `${i * 0.08}s` }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-condensed font-black text-xl text-white">{w.city}</h3>
                        <span className={`font-mono text-xs font-medium ${risk.text}`}>{risk.label}</span>
                      </div>
                      <Icon name={w.icon} size={28} className={risk.text} />
                    </div>
                    <div className="font-condensed font-black text-5xl text-white leading-none mb-1">{w.temp}</div>
                    <p className="font-mono text-sm text-muted-foreground">{w.condition}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* HISTORY SECTION */}
        {activeSection === "history" && (
          <div className="fade-in-up">
            <div className="mb-8">
              <h1 className="font-condensed font-black text-5xl text-white uppercase tracking-tight leading-none">
                Alert History
              </h1>
              <p className="font-mono text-sm text-muted-foreground mt-1">Past 30 days · Ontario-wide</p>
            </div>

            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-border"></div>
              <div className="space-y-3">
                {HISTORY.map((item, i) => {
                  const cfg = ALERT_LEVELS[item.level as keyof typeof ALERT_LEVELS];
                  return (
                    <div
                      key={i}
                      className="flex gap-6 items-start fade-in-up"
                      style={{ animationDelay: `${i * 0.07}s` }}
                    >
                      <div className="flex-shrink-0 w-12 flex justify-center pt-4">
                        <div className={`w-3 h-3 rounded-full ${cfg.dot} ring-4 ring-background`}></div>
                      </div>
                      <div className={`flex-1 rounded-lg border ${cfg.border} ${cfg.bg} p-4`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`font-condensed font-semibold text-xs uppercase tracking-widest px-2 py-0.5 rounded ${cfg.badge}`}
                            >
                              {cfg.label}
                            </span>
                            <span className="font-condensed font-bold text-base text-white">{item.title}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Icon name="CheckCircle" size={14} className="text-green-500" />
                            <span className="font-mono text-xs text-green-400">Resolved</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 mt-1">
                          <Icon name="Calendar" size={12} className="text-muted-foreground" />
                          <span className="font-mono text-xs text-muted-foreground">{item.date}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* CONTACT SECTION */}
        {activeSection === "contact" && (
          <div className="fade-in-up max-w-2xl mx-auto">
            <div className="mb-8">
              <h1 className="font-condensed font-black text-5xl text-white uppercase tracking-tight leading-none">
                Contact Us
              </h1>
              <p className="font-mono text-sm text-muted-foreground mt-1">Report an issue or get in touch</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { icon: "Phone", label: "Emergency", value: "911", sub: "Life-threatening emergencies" },
                { icon: "Phone", label: "Non-Emergency", value: "1-888-310-1122", sub: "OPP non-emergency line" },
                { icon: "Globe", label: "Website", value: "ontario.ca/alerts", sub: "Official provincial alerts" },
              ].map((c) => (
                <div key={c.label} className="bg-card border border-border rounded-lg p-4 text-center">
                  <Icon name={c.icon} size={20} className="text-red-500 mx-auto mb-2" />
                  <div className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1">{c.label}</div>
                  <div className="font-condensed font-bold text-white text-sm">{c.value}</div>
                  <div className="font-mono text-xs text-muted-foreground mt-0.5">{c.sub}</div>
                </div>
              ))}
            </div>

            {contactSent ? (
              <div className="bg-green-500/10 border border-green-500/40 rounded-lg p-8 text-center">
                <Icon name="CheckCircle" size={48} className="text-green-400 mx-auto mb-3" />
                <p className="font-condensed font-black text-3xl text-white">Message Sent!</p>
                <p className="font-mono text-sm text-muted-foreground mt-2">We'll get back to you shortly.</p>
              </div>
            ) : (
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="font-condensed font-bold text-xl text-white mb-5">Send a Message</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider block mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="Jane Smith"
                        className="w-full bg-background border border-border rounded px-3 py-2.5 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-red-500 transition-colors font-mono"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider block mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="jane@example.com"
                        className="w-full bg-background border border-border rounded px-3 py-2.5 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-red-500 transition-colors font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider block mb-1.5">
                      Subject
                    </label>
                    <select className="w-full bg-background border border-border rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors font-mono">
                      <option value="">Select a topic…</option>
                      <option>Report incorrect alert</option>
                      <option>Subscribe to notifications</option>
                      <option>Media inquiry</option>
                      <option>General question</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider block mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Your message here…"
                      className="w-full bg-background border border-border rounded px-3 py-2.5 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-red-500 transition-colors font-mono resize-none"
                    />
                  </div>
                  <button
                    onClick={() => setContactSent(true)}
                    className="w-full bg-red-600 hover:bg-red-500 text-white font-condensed font-black text-lg uppercase tracking-wider py-3 rounded transition-colors"
                  >
                    Send Message
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Icon name="Shield" size={16} className="text-red-500" />
              <span className="font-condensed font-bold text-white">GURNAV ALERT</span>
              <span className="font-mono text-xs text-muted-foreground">· Ontario Emergency Notifications</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="blink inline-block w-1.5 h-1.5 rounded-full bg-green-400"></span>
              <span>All systems operational · For life-threatening emergencies call 911</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
