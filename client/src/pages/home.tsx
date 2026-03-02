import { useState, useMemo } from "react";
import { companies, companyOrder, C, fmt, getInvestorColor, computeInvestorTotals } from "@/data/index";
import type { BoardMember, TimelineEvent, FundingRound, PolicyShift, SupplyChainEntity, CompanyData, FinancialMetric, RestructuringPhase } from "@/data/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import logoPath from "@assets/T_(1)_1772440426022.png";
import { ChevronDown, ChevronRight, ExternalLink, ArrowLeft } from "lucide-react";

function SevDot({ sev }: { sev: string }) {
  const color = sev === "critical" ? C.red : sev === "warn" ? C.warn : C.blue;
  return <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />;
}

function MetricCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-background rounded-md p-3 border border-border text-center">
      <p className="font-mono text-[7px] tracking-wider text-muted-foreground">{label}</p>
      <p className="font-serif text-lg font-bold" style={{ color }}>{value}</p>
    </div>
  );
}

function SiteHeader({ onLogoClick }: { onLogoClick: () => void }) {
  return (
    <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <button onClick={onLogoClick} className="flex items-center gap-2 hover:opacity-80 transition-opacity" data-testid="button-logo">
          <img src={logoPath} alt="Tech Horizon Labs" className="h-7 w-7" />
          <span className="font-mono text-xs text-muted-foreground tracking-wider hidden sm:inline">TECH HORIZON LABS</span>
        </button>
        <a href="https://techhorizonlabs.com" target="_blank" rel="noopener noreferrer"
          className="text-xs text-muted-foreground hover:text-primary transition-colors font-mono flex items-center gap-1" data-testid="link-main-site">
          Main Site <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </header>
  );
}

function HeroSection({ onSelectCompany }: { onSelectCompany: (id: string) => void }) {
  return (
    <div className="py-12 md:py-20">
      <div className="mb-10">
        <p className="font-mono text-[10px] text-primary tracking-[3px] mb-4 font-bold">AI INDUSTRY RESEARCH</p>
        <h1 className="font-serif text-4xl md:text-6xl text-foreground mb-4 leading-[1.1]">
          Power, Money &<br />Control in AI
        </h1>
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl leading-relaxed">
          Deep analysis of governance, funding, and policy across the world's most important AI companies.
          Free and open research from Tech Horizon Labs.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {companyOrder.map(id => {
          const co = companies[id];
          return (
            <button key={id} onClick={() => onSelectCompany(id)} data-testid={`company-card-${id}`}
              className="text-left p-4 rounded-lg border bg-card transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{ borderColor: co.meta.color + "25" }}>
              <p className="font-mono text-[10px] tracking-wider font-bold mb-1" style={{ color: co.meta.color }}>
                {co.meta.name.toUpperCase()}
              </p>
              <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2">{co.meta.tagline}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function GovernancePanel({ company, onPersonClick }: { company: CompanyData; onPersonClick: (p: BoardMember) => void }) {
  const accent = company.meta.color;
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
      {company.shareStructure && (
        <div className="rounded-lg border p-4 bg-card" style={{ borderColor: accent + "20" }}>
          <p className="font-mono text-[9px] tracking-[2px] font-bold mb-3" style={{ color: accent }}>
            {company.meta.id === "anthropic" ? "16-CLASS SHARE ARCHITECTURE · DELAWARE PBC" : "CORPORATE STRUCTURE"}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {company.shareStructure.map((s, i) => (
              <div key={i} className="bg-background rounded-lg p-3 border" style={{ borderColor: s.color + "20" }}>
                <p className="font-mono text-[10px] font-bold mb-1" style={{ color: s.color }}>{s.title}</p>
                <p className="text-xs text-foreground font-semibold">{s.who}</p>
                <p className="font-mono text-[11px] font-bold my-1" style={{ color: s.power.includes("ZERO") ? C.red : C.green }}>{s.power}</p>
                <p className="text-[10px] text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {company.ownership && (
        <div className="rounded-lg border p-4 bg-card" style={{ borderColor: accent + "20" }}>
          <p className="font-mono text-[9px] tracking-[2px] font-bold mb-3" style={{ color: accent }}>OWNERSHIP STRUCTURE</p>
          <div className="space-y-2">
            {company.ownership.map((o, i) => (
              <div key={i} className="flex items-center gap-3 p-2 rounded-md bg-background border border-border">
                <span className="font-serif text-lg font-bold w-12 text-right" style={{ color: o.color }}>{o.pct}%</span>
                <div className="flex-1 h-4 bg-card rounded border border-border overflow-hidden">
                  <div className="h-full rounded" style={{ width: `${o.pct}%`, backgroundColor: o.color + "55" }} />
                </div>
                <div className="min-w-[100px] sm:min-w-[120px]">
                  <p className="text-xs font-semibold" style={{ color: o.color }}>{o.label}</p>
                  <p className="text-[9px] text-muted-foreground">{o.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="font-mono text-[9px] tracking-[2px] font-bold" style={{ color: accent }}>
        {company.meta.id === "anthropic" ? "BOARD OF DIRECTORS · 6 SEATS" : "LEADERSHIP"}
      </p>
      <div className="space-y-2">
        {company.boardMembers.map((m, i) => (
          <button key={i} onClick={() => onPersonClick(m)} data-testid={`board-member-${i}`}
            className="w-full text-left bg-card rounded-lg p-3 border border-border flex items-center gap-3 transition-colors hover:border-primary/40">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
              style={{ backgroundColor: m.color + "15", border: `2px solid ${m.color}35`, color: m.color }}>
              {m.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm text-foreground font-semibold">{m.name}</span>
                <span className="font-mono text-[9px] px-2 py-0.5 rounded" style={{ backgroundColor: m.color + "18", color: m.color }}>
                  {m.seatType || m.tag}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground truncate">{m.role}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          </button>
        ))}
      </div>

      {company.trustees && company.trustees.length > 0 && (
        <div className="rounded-lg border p-4 bg-card" style={{ borderColor: C.green + "20" }}>
          <p className="font-mono text-[9px] tracking-[2px] font-bold mb-1" style={{ color: C.green }}>
            LONG-TERM BENEFIT TRUST · {company.trustees.length} TRUSTEES
          </p>
          <p className="text-[11px] text-muted-foreground mb-3 leading-relaxed">
            The LTBT appoints board members to ensure Anthropic stays mission-aligned. But 2 of 3 original safety-focused trustees departed and were replaced by geopolitics/policy experts.
          </p>
          <div className="space-y-2">
            {company.trustees.map((t, i) => (
              <button key={i} onClick={() => onPersonClick(t)}
                className="w-full text-left bg-background rounded-lg p-3 border border-border transition-colors hover:border-primary/40">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold"
                    style={{ backgroundColor: t.color + "15", color: t.color }}>{t.name[0]}</span>
                  <span className="text-sm text-foreground font-semibold">{t.name}</span>
                  <span className="font-mono text-[9px] px-2 py-0.5 rounded" style={{ backgroundColor: t.color + "18", color: t.color }}>{t.role}</span>
                </div>
                {t.keyFact && <p className="text-[11px] text-muted-foreground italic">"{t.keyFact}"</p>}
              </button>
            ))}
          </div>
          {company.departedTrustees && company.departedTrustees.length > 0 && (
            <div className="mt-3 bg-background rounded-lg p-3 border" style={{ borderColor: C.red + "18" }}>
              <p className="font-mono text-[9px] tracking-wider font-bold mb-2" style={{ color: C.red }}>DEPARTED TRUSTEES</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {company.departedTrustees.map((d, i) => (
                  <div key={i} className="p-2 rounded border" style={{ borderColor: C.red + "15", backgroundColor: C.red + "05" }}>
                    <p className="text-xs text-foreground font-semibold">{d.name}</p>
                    <p className="font-mono text-[10px]" style={{ color: C.red }}>{d.role} · Left {d.departed}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{d.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {company.financials && !company.restructuring && (
        <div className="rounded-lg border p-4 bg-card" style={{ borderColor: accent + "20" }}>
          <p className="font-mono text-[9px] tracking-[2px] font-bold mb-3" style={{ color: accent }}>KEY FINANCIALS</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {company.financials.map((f, i) => <MetricCard key={i} label={f.label} value={f.value} color={f.color} />)}
          </div>
        </div>
      )}
    </div>
  );
}

function TimelinePanel({ events, accent, title }: { events: TimelineEvent[]; accent: string; title?: string }) {
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
      {title && <p className="font-mono text-[9px] tracking-[2px] font-bold mb-2" style={{ color: accent }}>{title}</p>}
      {events.map((e, i) => (
        <div key={i} className="bg-card rounded-lg border border-border overflow-hidden">
          <button onClick={() => setExpanded(expanded === i ? null : i)} data-testid={`timeline-event-${i}`}
            className="w-full text-left p-3 flex items-center gap-3">
            <SevDot sev={e.sev} />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-foreground font-semibold">{e.title}</p>
              <p className="font-mono text-[10px] text-muted-foreground">{e.date}</p>
            </div>
            {expanded === i ? <ChevronDown className="w-4 h-4 text-muted-foreground" /> : <ChevronRight className="w-4 h-4 text-muted-foreground" />}
          </button>
          {expanded === i && (
            <div className="px-3 pb-3 animate-in fade-in slide-in-from-top-1 duration-200">
              <p className="text-xs text-muted-foreground leading-relaxed bg-background rounded-lg p-3">{e.desc}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function PentagonPanel({ events }: { events: TimelineEvent[] }) {
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="rounded-lg p-4 border" style={{ background: `linear-gradient(135deg, ${C.red}12, transparent)`, borderColor: C.red + "30" }}>
        <p className="font-mono text-[9px] tracking-[2px] font-bold mb-2" style={{ color: C.red }}>BREAKING · FEBRUARY 27, 2026</p>
        <h2 className="font-serif text-xl md:text-2xl text-foreground mb-2 leading-tight">
          Trump Bans All Federal Agencies from Using Anthropic
        </h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Executive order issued after Anthropic refused Pentagon demand for "all lawful uses" of Claude — including mass surveillance and autonomous weapons.
        </p>
        <div className="grid grid-cols-3 gap-2 mt-3">
          <MetricCard label="CONTRACT VALUE" value="$200M" color={C.red} />
          <MetricCard label="PHASE-OUT" value="6 Months" color={C.warn} />
          <MetricCard label="IPO RISK" value="$380B" color={C.red} />
        </div>
      </div>
      {events.map((e, i) => (
        <div key={i} className="bg-card rounded-lg border border-border overflow-hidden">
          <button onClick={() => setExpanded(expanded === i ? null : i)}
            className="w-full text-left p-3 flex items-center gap-3">
            <SevDot sev={e.sev} />
            <div className="flex-1"><p className="text-xs text-foreground font-semibold">{e.title}</p><p className="font-mono text-[10px] text-muted-foreground">{e.date}</p></div>
            {expanded === i ? <ChevronDown className="w-4 h-4 text-muted-foreground" /> : <ChevronRight className="w-4 h-4 text-muted-foreground" />}
          </button>
          {expanded === i && (
            <div className="px-3 pb-3"><p className="text-xs text-muted-foreground leading-relaxed bg-background rounded-lg p-3">{e.desc}</p></div>
          )}
        </div>
      ))}
    </div>
  );
}

function PolicyPanel({ shifts, accent }: { shifts: PolicyShift[]; accent: string }) {
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <p className="font-mono text-[9px] tracking-[2px] font-bold mb-2" style={{ color: accent }}>POLICY SHIFTS · BEFORE vs. AFTER</p>
      {shifts.map((p, i) => (
        <div key={i} className="bg-card rounded-lg p-3 border cursor-pointer" style={{ borderColor: p.color + "20" }}
          onClick={() => setExpanded(expanded === i ? null : i)}>
          <div className="flex justify-between items-center" style={{ marginBottom: expanded === i ? "10px" : 0 }}>
            <div>
              <p className="font-serif text-base md:text-lg text-foreground">{p.title}</p>
              <p className="font-mono text-[10px] font-bold" style={{ color: p.color }}>{p.area} · {p.date}</p>
            </div>
            {expanded === i ? <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" /> : <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />}
          </div>
          {expanded === i && (
            <div className="animate-in fade-in slide-in-from-top-1 duration-200 space-y-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="bg-background rounded-lg p-3 border" style={{ borderColor: C.red + "15" }}>
                  <p className="font-mono text-[9px] tracking-wider font-bold mb-1" style={{ color: C.red }}>BEFORE</p>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">{p.before}</p>
                </div>
                <div className="bg-background rounded-lg p-3 border" style={{ borderColor: C.green + "15" }}>
                  <p className="font-mono text-[9px] tracking-wider font-bold mb-1" style={{ color: C.green }}>AFTER</p>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">{p.after}</p>
                </div>
              </div>
              <div className="rounded-md p-3 border" style={{ backgroundColor: p.color + "08", borderColor: p.color + "15" }}>
                <p className="font-mono text-[9px] tracking-wider font-bold mb-1" style={{ color: p.color }}>SIGNIFICANCE</p>
                <p className="text-[11px] text-foreground leading-relaxed">{p.significance}</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function SupplyChainPanel({ entities }: { entities: SupplyChainEntity[] }) {
  const impactColors: Record<string, string> = { CRITICAL: C.red, HIGH: C.warn, MEDIUM: C.blue, BENEFICIARY: C.green };
  return (
    <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <p className="font-mono text-[9px] tracking-[2px] font-bold" style={{ color: C.gold }}>DEFENSE SUPPLY CHAIN IMPACT</p>
      <p className="text-[11px] text-muted-foreground leading-relaxed mb-3">
        Trump's supply chain risk designation means: no contractor, supplier, or partner doing business with the US military may conduct ANY commercial activity with Anthropic.
      </p>
      {entities.map((s, i) => (
        <div key={i} className="bg-card rounded-lg p-3 border" style={{ borderColor: s.color + "20" }}>
          <div className="flex justify-between items-center mb-1">
            <div className="flex items-center gap-2">
              <span className="text-sm text-foreground font-semibold">{s.name}</span>
              {s.ticker !== "N/A" && s.ticker !== "Private" && <span className="font-mono text-[10px] text-muted-foreground">{s.ticker}</span>}
            </div>
            <span className="font-mono text-[9px] px-2 py-0.5 rounded font-bold"
              style={{ backgroundColor: (impactColors[s.impact] || C.dim) + "18", color: impactColors[s.impact] || C.dim }}>{s.impact}</span>
          </div>
          <p className="font-mono text-[10px] font-semibold mb-1" style={{ color: s.color }}>{s.role}</p>
          <p className="text-[11px] text-muted-foreground leading-relaxed">{s.desc}</p>
        </div>
      ))}
    </div>
  );
}

function RoundDetail({ r, accent }: { r: FundingRound; accent: string }) {
  return (
    <div className="bg-card rounded-lg p-4 border border-border animate-in fade-in slide-in-from-bottom-2 duration-200">
      <div className="flex flex-col sm:flex-row justify-between items-start mb-3 gap-2">
        <div>
          <p className="font-serif text-lg text-foreground">{r.label}</p>
          <p className="font-mono text-[10px] text-muted-foreground">{r.date} · Led by {r.lead}</p>
        </div>
        <div className="text-left sm:text-right">
          <p className="font-serif text-xl font-bold" style={{ color: accent }}>{fmt(r.total)}</p>
          {r.val && <p className="font-mono text-[10px] text-muted-foreground">@ {fmt(r.val)} val</p>}
        </div>
      </div>
      <div className="space-y-1 mb-3">
        {r.inv.map((inv, i) => {
          const maxA = Math.max(...r.inv.map(x => x.a));
          return (
            <div key={i} className="flex items-center gap-2 p-1.5 rounded bg-background">
              <span className="text-[11px] w-20 sm:w-28 truncate font-semibold flex-shrink-0" style={{ color: getInvestorColor(inv.n) }}>{inv.n}</span>
              <div className="flex-1 h-3 bg-card rounded overflow-hidden">
                <div className="h-full rounded" style={{ width: `${(inv.a / maxA) * 100}%`, backgroundColor: getInvestorColor(inv.n) + "55" }} />
              </div>
              <span className="font-mono text-xs text-foreground font-bold min-w-[50px] text-right">{fmt(inv.a)}</span>
            </div>
          );
        })}
      </div>
      {r.events.length > 0 && (
        <div className="border-t border-border pt-2">
          {r.events.map((e, i) => <p key={i} className="text-[11px] text-muted-foreground mb-0.5">{e}</p>)}
        </div>
      )}
    </div>
  );
}

function FundingPanel({ rounds, accent }: { rounds: FundingRound[]; accent: string }) {
  const [active, setActive] = useState<number | null>(null);
  const maxTotal = Math.max(...rounds.map(x => x.total));
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="overflow-x-auto pb-3">
        <div className="flex gap-1 items-end min-w-fit pt-2">
          {rounds.map((r, i) => {
            const h = Math.max(24, (r.total / maxTotal) * 120);
            const barW = Math.max(44, Math.min(80, 600 / rounds.length));
            return (
              <button key={i} onClick={() => setActive(active === i ? null : i)} data-testid={`funding-round-${i}`}
                className="flex flex-col items-center gap-1" style={{ width: barW }}>
                <span className="font-mono text-[7px] text-muted-foreground">{fmt(r.total)}</span>
                <div className="w-full rounded-t transition-all duration-300"
                  style={{ height: h, backgroundColor: active === i ? accent : accent + "44", border: active === i ? `2px solid ${accent}` : "none" }} />
                <span className="font-mono text-[7px] text-muted-foreground text-center leading-tight">{r.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      {active !== null ? (
        <RoundDetail r={rounds[active]} accent={accent} />
      ) : (
        <div className="text-center p-8 text-muted-foreground font-mono text-xs bg-card rounded-lg border border-dashed border-border">
          Click any round above to see full investor breakdown
        </div>
      )}
    </div>
  );
}

function InvestorPanel({ company }: { company: CompanyData }) {
  const accent = company.meta.color;
  const sorted = useMemo(() => computeInvestorTotals(company.fundingRounds), [company.fundingRounds]);
  const maxAmt = sorted[0]?.[1] || 1;
  const totalAll = sorted.reduce((s, [, a]) => s + a, 0);
  const [expandedInv, setExpandedInv] = useState<string | null>(null);

  return (
    <div className="space-y-1 animate-in fade-in slide-in-from-bottom-2 duration-300">
      {sorted.map(([name, amt], i) => {
        const profile = company.investorProfiles?.[name];
        const isExpanded = expandedInv === name;
        return (
          <div key={i}>
            <button onClick={() => profile ? setExpandedInv(isExpanded ? null : name) : null}
              data-testid={`investor-${i}`}
              className={`w-full flex items-center gap-2 p-2 rounded-md bg-card border border-border text-left transition-colors ${profile ? "cursor-pointer hover:border-primary/30" : "cursor-default"}`}>
              <span className="text-[11px] w-24 sm:w-28 truncate font-semibold flex-shrink-0" style={{ color: getInvestorColor(name) }}>{name}</span>
              <div className="flex-1 h-4 bg-background rounded overflow-hidden">
                <div className="h-full rounded" style={{ width: `${(amt / maxAmt) * 100}%`, backgroundColor: getInvestorColor(name) + "55" }} />
              </div>
              <span className="font-mono text-xs text-foreground font-bold min-w-[50px] text-right">{fmt(amt)}</span>
              {profile && (isExpanded ? <ChevronDown className="w-3 h-3 text-muted-foreground" /> : <ChevronRight className="w-3 h-3 text-muted-foreground" />)}
            </button>
            {isExpanded && profile && (
              <div className="bg-card rounded-lg p-3 border border-border mt-1 mb-2 ml-2 animate-in fade-in slide-in-from-top-1 duration-200">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
                  {[
                    { l: "TOTAL INVESTED", v: profile.total, c: profile.color },
                    { l: "EQUITY", v: profile.equity, c: accent },
                    { l: "VOTES", v: profile.votes, c: profile.votes === "ZERO" ? C.red : C.green },
                    { l: "BOARD SEAT", v: profile.boardSeat, c: profile.boardSeat.includes("YES") ? C.green : C.dim },
                    { l: "TYPE", v: profile.type, c: C.sub },
                    { l: "HQ", v: profile.hq, c: C.sub },
                  ].map((m, j) => (
                    <div key={j} className="bg-background rounded p-2 border border-border">
                      <p className="font-mono text-[7px] tracking-wider text-muted-foreground">{m.l}</p>
                      <p className="text-[11px] font-semibold" style={{ color: m.c }}>{m.v}</p>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">{profile.desc}</p>
              </div>
            )}
          </div>
        );
      })}
      <p className="text-center mt-3 font-mono text-[10px] text-muted-foreground">
        TOTAL: {fmt(totalAll)} across {company.fundingRounds.length} rounds
        {Object.keys(company.investorProfiles || {}).length > 0 && " · Click investors with profiles for deep-dive"}
      </p>
    </div>
  );
}

function ValuationPanel({ rounds, accent }: { rounds: FundingRound[]; accent: string }) {
  const vals = rounds.filter(r => r.val).map(r => ({ label: r.label, val: r.val!, date: r.date }));
  const maxV = Math.max(...vals.map(v => v.val));
  if (vals.length === 0) return <p className="text-muted-foreground text-sm p-8 text-center">No valuation data available.</p>;
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex items-end gap-1 h-48 p-2">
        {vals.map((v, i) => (
          <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
            <p className="font-mono text-[8px] mb-1 text-center" style={{ color: accent }}>{fmt(v.val)}</p>
            <div className="w-4/5 rounded-t min-h-[4px] transition-all duration-500"
              style={{ height: `${(v.val / maxV) * 160}px`, background: `linear-gradient(180deg, ${accent}, ${accent}44)` }} />
            <p className="font-mono text-[7px] text-muted-foreground mt-1 text-center leading-tight">{v.label}<br />{v.date.split(" ")[0]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function RestructuringPanel({ phases, financials, accent }: { phases: RestructuringPhase[]; financials?: FinancialMetric[]; accent: string }) {
  return (
    <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <p className="font-mono text-[9px] tracking-[2px] font-bold" style={{ color: accent }}>CORPORATE EVOLUTION</p>
      {phases.map((p, i) => (
        <div key={i} className="bg-card rounded-lg p-3 border border-border" style={{ borderLeftWidth: "3px", borderLeftColor: p.color }}>
          <p className="font-mono text-xs font-bold mb-1" style={{ color: p.color }}>{p.phase}</p>
          <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
        </div>
      ))}
      {financials && (
        <div className="rounded-lg p-3 border" style={{ backgroundColor: C.red + "08", borderColor: C.red + "20" }}>
          <p className="font-mono text-[9px] tracking-wider font-bold mb-2" style={{ color: C.red }}>FINANCIALS</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {financials.map((f, i) => <MetricCard key={i} label={f.label} value={f.value} color={f.color} />)}
          </div>
        </div>
      )}
    </div>
  );
}

function CompetitionPanel({ company }: { company: CompanyData }) {
  const accent = company.meta.color;
  return (
    <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <p className="font-mono text-[9px] tracking-[2px] font-bold" style={{ color: accent }}>
        {company.meta.id === "kimi" ? "CHINA'S 'SIX LITTLE TIGERS' · AI STARTUP LANDSCAPE" : "COMPETITIVE LANDSCAPE"}
      </p>
      {company.meta.id === "kimi" && (
        <p className="text-[11px] text-muted-foreground leading-relaxed mb-2">
          China's LLM market saw a 92% API price collapse from May 2024 to early 2025. ByteDance's Doubao dominates on users. DeepSeek leads open-source. Moonshot/Kimi is pivoting overseas to survive.
        </p>
      )}
      {company.competitors?.map((c, i) => (
        <div key={i} className="bg-card rounded-lg p-3 border" style={{ borderColor: c.color + "20" }}>
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm text-foreground font-semibold">{c.name}</span>
            <span className="font-mono text-[10px] font-semibold" style={{ color: c.color }}>{c.users}</span>
          </div>
          <p className="text-[11px] text-muted-foreground leading-relaxed">{c.note}</p>
        </div>
      ))}
      {company.competitorStats && (
        <div className="rounded-lg p-3 border mt-3" style={{ backgroundColor: accent + "08", borderColor: accent + "20" }}>
          <p className="font-mono text-[9px] font-bold mb-2" style={{ color: accent }}>{company.meta.name.toUpperCase()}'S POSITION</p>
          <div className="grid grid-cols-3 gap-2">
            {company.competitorStats.map((s, i) => <MetricCard key={i} label={s.label} value={s.value} color={s.color} />)}
          </div>
        </div>
      )}
    </div>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();
  const subscribe = useMutation({
    mutationFn: async (emailVal: string) => {
      const res = await apiRequest("POST", "/api/newsletter/subscribe", { email: emailVal });
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Subscribed", description: "You're on the list. Watch your inbox." });
      setEmail("");
    },
    onError: (err: Error) => {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    },
  });

  return (
    <section className="border-t border-border bg-card/50">
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <p className="font-mono text-[10px] tracking-[3px] text-primary font-bold mb-3">TECH HORIZON LABS RESEARCH</p>
        <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-3">Get Research Updates</h2>
        <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
          New company analyses, governance updates, and funding intelligence. Free, no spam.
        </p>
        <form onSubmit={e => { e.preventDefault(); if (email) subscribe.mutate(email); }}
          className="flex gap-2 max-w-sm mx-auto" data-testid="newsletter-form">
          <Input type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)}
            required className="flex-1 bg-background" data-testid="input-email" />
          <Button type="submit" disabled={subscribe.isPending} data-testid="button-subscribe">
            {subscribe.isPending ? "..." : "Subscribe"}
          </Button>
        </form>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[9px] text-muted-foreground">Tech Horizon Labs · Research</span>
          <a href="https://techhorizonlabs.com" target="_blank" rel="noopener noreferrer"
            className="font-mono text-[9px] text-primary hover:underline flex items-center gap-1" data-testid="link-footer-site">
            techhorizonlabs.com <ExternalLink className="w-3 h-3" />
          </a>
        </div>
        <p className="font-mono text-[8px] text-muted-foreground text-center md:text-right max-w-lg">
          Sources: SEC filings, Crunchbase, FT, Bloomberg, CNBC, AP, Reuters, Semafor, DefenseScoop, TechCrunch, SCMP
        </p>
      </div>
    </footer>
  );
}

function PersonModal({ person, onClose }: { person: BoardMember | null; onClose: () => void }) {
  if (!person) return null;
  const fields = [
    person.born && { label: "Born", value: person.born },
    person.parents && { label: "Family", value: person.parents },
    person.education && { label: "Education", value: person.education },
    person.career && { label: "Career", value: person.career },
    person.voting && { label: "Voting Power", value: person.voting },
    person.personal && { label: "Personal", value: person.personal },
    person.keyFact && { label: "Key Fact", value: person.keyFact },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <Dialog open={!!person} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold"
              style={{ backgroundColor: person.color + "15", border: `2px solid ${person.color}35`, color: person.color }}>
              {person.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
            </div>
            <div>
              <DialogTitle className="text-foreground">{person.name}</DialogTitle>
              <p className="text-xs text-muted-foreground">{person.role}</p>
            </div>
          </div>
        </DialogHeader>
        <p className="text-xs text-muted-foreground leading-relaxed mt-2">{person.desc}</p>
        {fields.length > 0 && (
          <div className="space-y-3 mt-3">
            {fields.map((f, i) => (
              <div key={i}>
                <p className="font-mono text-[9px] tracking-wider font-bold mb-1" style={{ color: person.color }}>{f.label.toUpperCase()}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.value}</p>
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function CompanyView({ company, tabId, setTabId, onPersonClick, onBack }: {
  company: CompanyData;
  tabId: string;
  setTabId: (t: string) => void;
  expandedItem: number | null;
  setExpandedItem: (n: number | null) => void;
  onPersonClick: (p: BoardMember) => void;
  onBack: () => void;
}) {
  const accent = company.meta.color;
  return (
    <div>
      <button onClick={onBack} className="flex items-center gap-1 text-muted-foreground text-xs mb-4 hover:text-foreground transition-colors" data-testid="button-back">
        <ArrowLeft className="w-4 h-4" /> All companies
      </button>
      <div className="mb-6">
        <p className="font-mono text-[9px] tracking-[3px] mb-2 font-bold" style={{ color: accent }}>
          {company.meta.name.toUpperCase()} · UPDATED FEB 2026
        </p>
        <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-1 leading-tight">
          {company.meta.headerTitle}<br />{company.meta.headerSubtitle}
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed">{company.meta.tagline}</p>
      </div>
      <div className="flex gap-1 mb-5 overflow-x-auto pb-2">
        {company.tabs.map(tab => (
          <button key={tab.id} onClick={() => setTabId(tab.id)} data-testid={`tab-${tab.id}`}
            className="px-3 py-1.5 rounded-md font-mono text-[9px] tracking-wide whitespace-nowrap flex items-center gap-1 transition-all border"
            style={tabId === tab.id
              ? { backgroundColor: accent, color: "#0a0a12", borderColor: accent, fontWeight: 700 }
              : { backgroundColor: "transparent", color: C.sub, borderColor: "hsl(240 5% 16%)" }}>
            {tab.label}
            {tab.badge && (
              <span className="ml-1 px-1 rounded text-[7px] font-bold"
                style={{
                  backgroundColor: tabId === tab.id ? "#0a0a1244" : C.red + "30",
                  color: tabId === tab.id ? "#0a0a12" : C.red,
                }}>{tab.badge}</span>
            )}
          </button>
        ))}
      </div>
      {tabId === "governance" && <GovernancePanel company={company} onPersonClick={onPersonClick} />}
      {tabId === "pentagon" && company.pentagonTimeline && <PentagonPanel events={company.pentagonTimeline} />}
      {tabId === "policy" && company.policyShifts && <PolicyPanel shifts={company.policyShifts} accent={accent} />}
      {tabId === "supply" && company.supplyChain && <SupplyChainPanel entities={company.supplyChain} />}
      {tabId === "funding" && <FundingPanel rounds={company.fundingRounds} accent={accent} />}
      {tabId === "investors" && <InvestorPanel company={company} />}
      {tabId === "valuation" && <ValuationPanel rounds={company.fundingRounds} accent={accent} />}
      {tabId === "timeline" && company.timeline && <TimelinePanel events={company.timeline} accent={accent} />}
      {tabId === "safety" && company.safetyIssues && <TimelinePanel events={company.safetyIssues} accent={C.red} title="SAFETY & ETHICS ISSUES" />}
      {tabId === "restructuring" && company.restructuring && <RestructuringPanel phases={company.restructuring} financials={company.financials} accent={accent} />}
      {tabId === "copyright" && company.copyrightCases && <TimelinePanel events={company.copyrightCases} accent={accent} title="COPYRIGHT & LEGAL CASES" />}
      {tabId === "controversies" && company.controversies && <TimelinePanel events={company.controversies} accent={accent} title="CONTROVERSIES" />}
      {tabId === "competition" && company.competitors && <CompetitionPanel company={company} />}
    </div>
  );
}

export default function HomePage() {
  const [companyId, setCompanyId] = useState<string | null>(null);
  const [tabId, setTabId] = useState("");
  const [expandedItem, setExpandedItem] = useState<number | null>(null);
  const [selectedPerson, setSelectedPerson] = useState<BoardMember | null>(null);

  const company = companyId ? companies[companyId] : null;

  const selectCompany = (id: string) => {
    setCompanyId(id);
    setTabId(companies[id].tabs[0]?.id || "");
    setExpandedItem(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader onLogoClick={() => { setCompanyId(null); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
      <main className="max-w-5xl mx-auto px-4 py-6">
        {!company ? (
          <HeroSection onSelectCompany={selectCompany} />
        ) : (
          <CompanyView
            company={company}
            tabId={tabId}
            setTabId={(t) => { setTabId(t); setExpandedItem(null); }}
            expandedItem={expandedItem}
            setExpandedItem={setExpandedItem}
            onPersonClick={setSelectedPerson}
            onBack={() => setCompanyId(null)}
          />
        )}
      </main>
      <NewsletterSection />
      <SiteFooter />
      <PersonModal person={selectedPerson} onClose={() => setSelectedPerson(null)} />
    </div>
  );
}
