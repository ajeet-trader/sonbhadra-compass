import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Clock, IndianRupee, Mail, Building2, AlertCircle, CheckCircle2, ExternalLink } from "lucide-react";

const STEPS = [
  {
    step: 1,
    title: "Identify the Public Authority",
    desc: "Every government office, PSU, and local body is a 'Public Authority' under RTI Act. For Sonbhadra district-level works, file with the relevant department's Public Information Officer (PIO).",
    tip: "For development project details, the PIO is usually in the executing department (PWD, Jal Nigam, DRDA, etc.).",
  },
  {
    step: 2,
    title: "Write Your Application",
    desc: "Write in Hindi or English. State clearly: your name, address, and the specific information you want. You do NOT need to give any reason. Keep it simple and factual.",
    tip: "Example: 'Please provide the contract agreement, list of works completed, and payments made for [Project Name] in [Block], under [Scheme], for FY 2023-24.'",
  },
  {
    step: 3,
    title: "Pay Application Fee",
    desc: "For central government departments: ₹10 by postal order, demand draft, or online (RTIOnline). For UP state departments: ₹10 IPO or court fee stamp. BPL card holders are exempt.",
    tip: "Keep the fee receipt/acknowledgment safe — it is proof of filing.",
  },
  {
    step: 4,
    title: "Submit the Application",
    desc: "Submit by post (registered), in person at the PIO office, or online at the RTI Online Portal (for central ministries). UP state RTI can be filed via Jansunwai or in person.",
    tip: "If filing by hand, get an acknowledgment receipt with date and stamp.",
  },
  {
    step: 5,
    title: "Wait for Response (30 days)",
    desc: "The PIO must respond within 30 days. For information concerning life or liberty, within 48 hours. If no reply in 30 days, it is deemed a refusal — file a First Appeal.",
    tip: "Start counting from the date the PIO receives your application, not when you posted it.",
  },
  {
    step: 6,
    title: "First Appeal (if needed)",
    desc: "If unsatisfied or no reply, file a First Appeal with the First Appellate Authority (FAA) — a senior officer in the same department. No fee. Within 30 days of receiving PIO reply (or 30+5 days if no reply).",
    tip: "The FAA must decide within 30 days (extendable to 45 in special cases).",
  },
  {
    step: 7,
    title: "Second Appeal to Information Commission",
    desc: "If still unsatisfied, file a Second Appeal with the UP State Information Commission (state departments) or Central Information Commission (central departments). Within 90 days of FAA order.",
    tip: "The Information Commissioner can impose a penalty of ₹250/day (up to ₹25,000) on erring PIOs.",
  },
];

const CONTACTS = [
  { role: "District Collectorate (PIO for District Administration)", address: "Collectorate, Robertsganj, Sonbhadra - 231216", phone: "05446-222250" },
  { role: "PWD Division — Roads & Buildings", address: "PWD Division Office, Robertsganj", phone: "05446-222352" },
  { role: "UP Jal Nigam Rural Division", address: "Jal Nigam Office, Robertsganj", phone: "05446-222501" },
  { role: "Basic Shiksha Adhikari (BSA) Office", address: "BSA Office, Robertsganj", phone: "05446-222178" },
  { role: "Chief Medical Officer (CMO) Office", address: "CMO Office, Robertsganj", phone: "05446-222312" },
  { role: "District Rural Development Authority (DRDA)", address: "DRDA Office, Collectorate Campus", phone: "05446-222410" },
  { role: "UP State Information Commission (Second Appeal)", address: "4/1 Sardar Patel Marg, Lucknow - 226001", phone: "0522-2239209" },
];

const USEFUL_LINKS = [
  { label: "RTI Online Portal (Central Govt)", url: "https://rtionline.gov.in", note: "For PMGSY, NHM, PMAY, MoRD, etc." },
  { label: "UP Jansunwai (State Online RTI)", url: "https://jansunwai.up.nic.in", note: "For UP state departments" },
  { label: "CIC – Central Information Commission", url: "https://cic.gov.in", note: "Second appeal for central PTI matters" },
  { label: "UP State Information Commission", url: "https://upsic.up.nic.in", note: "Second appeal for UP state matters" },
  { label: "ECI – Voter Info / Representative Queries", url: "https://voters.eci.gov.in", note: "Verify elected representatives data" },
  { label: "CAG Reports – UP (Comptroller & Auditor General)", url: "https://cag.gov.in/en/state/uttar-pradesh", note: "Budget utilization records and audit reports for UP schemes" },
];

export default function RTIGuide() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary">RTI Filing Guide</h1>
        <p className="text-muted-foreground">Your right to information — how to file, appeal, and get answers on government projects in Sonbhadra</p>
      </div>

      {/* Quick facts */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Clock, label: "Response time", value: "30 days", color: "text-primary" },
          { icon: IndianRupee, label: "Application fee", value: "₹10", color: "text-primary" },
          { icon: FileText, label: "No. of appeals", value: "2 levels", color: "text-amber-600" },
          { icon: AlertCircle, label: "Max PIO penalty", value: "₹25,000", color: "text-destructive" },
        ].map(f => (
          <Card key={f.label}>
            <CardContent className="pt-4 flex items-center gap-3">
              <f.icon className={`h-8 w-8 ${f.color} shrink-0`} />
              <div>
                <p className="text-xs text-muted-foreground">{f.label}</p>
                <p className="text-lg font-bold">{f.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Step by step */}
      <Card>
        <CardHeader>
          <CardTitle>Step-by-Step RTI Filing Process</CardTitle>
          <CardDescription>Under the Right to Information Act, 2005</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {STEPS.map(s => (
            <div key={s.step} className="flex gap-4">
              <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ backgroundColor: "#1a3a2a" }}>
                {s.step}
              </div>
              <div className="space-y-1">
                <p className="font-semibold">{s.title}</p>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
                <div className="flex items-start gap-2 mt-1 bg-amber-50 border border-amber-100 rounded px-3 py-2">
                  <AlertCircle className="h-3.5 w-3.5 text-amber-600 mt-0.5 shrink-0" />
                  <p className="text-xs text-amber-800">{s.tip}</p>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Sample questions */}
      <Card>
        <CardHeader>
          <CardTitle>Sample RTI Questions for Sonbhadra Projects</CardTitle>
          <CardDescription>Copy and adapt these for your application</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            "Please provide the work order, contractor agreement, and payment vouchers for [PROJECT NAME] in [BLOCK] under [SCHEME] for FY [YEAR].",
            "What is the current physical and financial progress of [PROJECT NAME]? Provide measurement book entries and inspection reports.",
            "How many households in [VILLAGE], [BLOCK] have received Jal Jeevan Mission tap water connections as of [DATE]? Provide the beneficiary list.",
            "Provide the list of PMAY-G beneficiaries in [BLOCK] for FY 2023-24 with Aadhaar-seeded amounts disbursed.",
            "What is the DPR (Detailed Project Report) and sanctioned cost for [ROAD PROJECT]? Provide the technical estimate and TS order copy.",
            "Provide the inspection/vigilance reports for the construction of [SCHOOL/CHC] in [VILLAGE] under Samagra Shiksha / NHM.",
            "What action was taken on the complaint/grievance registered on Jansunwai portal with reference number [REF NO]?",
          ].map((q, i) => (
            <div key={i} className="flex items-start gap-3 p-3 bg-muted/30 rounded-md border">
              <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <p className="text-sm font-mono text-muted-foreground">{q}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* PIO contacts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Building2 className="h-4 w-4" /> Key PIO Contacts – Sonbhadra</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {CONTACTS.map(c => (
              <div key={c.role} className="text-sm border-b pb-3 last:border-0">
                <p className="font-medium">{c.role}</p>
                <p className="text-muted-foreground text-xs">{c.address}</p>
                <p className="text-xs text-primary">{c.phone}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Useful links */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ExternalLink className="h-4 w-4" /> Useful Portals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {USEFUL_LINKS.map(l => (
              <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer"
                className="block p-3 border rounded-md hover:border-primary hover:bg-muted/30 transition-colors">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-primary">{l.label}</p>
                  <ExternalLink className="h-3 w-3 text-muted-foreground" />
                </div>
                <p className="text-xs text-muted-foreground">{l.note}</p>
              </a>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="border-amber-200 bg-amber-50">
        <CardContent className="pt-4 text-sm text-amber-900 space-y-1">
          <p className="font-semibold">⚠ Disclaimer</p>
          <p>This guide is for informational purposes only and does not constitute legal advice. RTI procedures may have changed — always verify with the latest RTI Act guidelines or consult a legal aid centre. For complex cases, contact the District Legal Services Authority (DLSA), Robertsganj at 05446-222299.</p>
        </CardContent>
      </Card>
    </div>
  );
}
