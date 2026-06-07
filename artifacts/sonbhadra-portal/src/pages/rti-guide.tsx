import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FileText, Clock, IndianRupee, Mail, Building2, AlertCircle,
  CheckCircle2, ExternalLink, Copy, Check, ChevronDown, ChevronUp,
  ShieldAlert, HelpCircle, ArrowRight,
} from "lucide-react";

/* ---- Data ---- */
const STEPS = [
  {
    step: 1,
    title: "Identify the Public Authority",
    desc: "Every government office, PSU, and local body is a 'Public Authority' under RTI Act 2005. For Sonbhadra district-level works, file with the relevant department's Public Information Officer (PIO).",
    tip: "For development project details, the PIO is usually in the executing department (PWD, Jal Nigam, DRDA, etc.). For central schemes (PMGSY, NHM, PMAY), file at the district-level office of that scheme.",
  },
  {
    step: 2,
    title: "Write Your Application",
    desc: "Write in Hindi or English. State your name, full postal address, and the exact information you want. You are NOT required to give any reason or justification. Keep it specific and factual.",
    tip: "Be precise — ask for 'copies of work order, contractor agreement, and payment vouchers for [Project] in [Block], FY 2023-24' rather than 'all project information'.",
  },
  {
    step: 3,
    title: "Pay the Application Fee",
    desc: "Central departments: ₹10 by postal order, demand draft, or via RTIOnline portal. UP state departments: ₹10 by Indian Postal Order (IPO) or court fee stamp. BPL card holders are completely exempt.",
    tip: "For additional pages of information: ₹2 per page (central), ₹2 per page (UP state). Keep all receipts — they are proof of filing.",
  },
  {
    step: 4,
    title: "Submit the Application",
    desc: "Options: (a) By registered post to PIO office, (b) In person at PIO office and get acknowledgment receipt, (c) Online at RTIOnline.gov.in for central ministries, (d) Via Jansunwai portal for UP state departments.",
    tip: "If filing by hand, insist on a stamped receipt with the receiving officer's name. This is your legal proof of timely filing.",
  },
  {
    step: 5,
    title: "Wait for Response — 30 Days",
    desc: "The PIO must respond within 30 days. For information concerning life or liberty, within 48 hours. If the PIO transfers your application to another department, that adds 5 days. No response in 30 days = deemed refusal.",
    tip: "Keep a diary note of the date the PIO received your application (postmark + 2 days for post). Your 30-day clock starts there.",
  },
  {
    step: 6,
    title: "First Appeal (if needed)",
    desc: "If unsatisfied with the response, or if no reply was received, file a First Appeal with the First Appellate Authority (FAA) — a senior officer in the same department. No fee required. Must be filed within 30 days of the PIO response (or within 35 days if no reply).",
    tip: "The FAA must decide within 30 days (extendable to 45 in special cases). State clearly why the PIO response was incomplete or unsatisfactory.",
  },
  {
    step: 7,
    title: "Second Appeal — Information Commission",
    desc: "If still unsatisfied after the First Appeal, file a Second Appeal with the UP State Information Commission (state departments) or Central Information Commission (central departments). Must be filed within 90 days of the FAA order.",
    tip: "The Information Commissioner can impose a penalty of ₹250/day on erring PIOs (up to ₹25,000) and recommend disciplinary action. Success rates are higher if you clearly document all prior attempts.",
  },
];

const PIO_CONTACTS = [
  {
    category: "District Administration",
    contacts: [
      { role: "District Collectorate — PIO for District Admin / Revenue", address: "Collectorate, Robertsganj, Sonbhadra - 231216", phone: "05446-222250", schemes: "General district matters, revenue records, land" },
      { role: "District Rural Development Authority (DRDA)", address: "DRDA Office, Collectorate Campus, Robertsganj", phone: "05446-222410", schemes: "PMAY-G, MGNREGA, NRLM, IAY" },
      { role: "Chief Development Officer (CDO) Office", address: "CDO Office, Collectorate Campus, Robertsganj", phone: "05446-222456", schemes: "Rural development schemes coordination" },
    ],
  },
  {
    category: "Infrastructure & Works",
    contacts: [
      { role: "PWD (Public Works Dept) Division-I — Roads & Bridges", address: "PWD Division Office, Robertsganj", phone: "05446-222352", schemes: "State highways, district roads, bridges" },
      { role: "PWD (Rural Roads) / PMGSY Division", address: "PMGSY PIU Office, Robertsganj", phone: "05446-222353", schemes: "PMGSY rural road projects" },
      { role: "UP Jal Nigam — Rural Division", address: "Jal Nigam Office, Robertsganj", phone: "05446-222501", schemes: "Jal Jeevan Mission, piped water supply" },
    ],
  },
  {
    category: "Health & Education",
    contacts: [
      { role: "Chief Medical Officer (CMO) Office", address: "CMO Office, District Hospital Campus, Robertsganj", phone: "05446-222312", schemes: "NHM, PHC/CHC construction, health schemes" },
      { role: "Basic Shiksha Adhikari (BSA) Office", address: "BSA Office, Robertsganj", phone: "05446-222178", schemes: "Samagra Shiksha, school construction, Mid-Day Meal" },
    ],
  },
  {
    category: "Utilities & Environment",
    contacts: [
      { role: "UP Power Corporation Ltd (UPPCL) — Division Sonbhadra", address: "UPPCL Division Office, Robertsganj", phone: "05446-222600", schemes: "RDSS, DDUGJY, electrification schemes" },
      { role: "District Forest Officer (DFO) — Sonbhadra", address: "DFO Office, Robertsganj", phone: "05446-222601", schemes: "CAMPA afforestation, forest rights" },
    ],
  },
  {
    category: "Appeals & Commission",
    contacts: [
      { role: "UP State Information Commission — Second Appeal", address: "4/1 Sardar Patel Marg, Lucknow - 226001", phone: "0522-2239209", schemes: "Second appeal for all UP state matters" },
      { role: "District Legal Services Authority (DLSA) — Free Aid", address: "District Court Complex, Robertsganj", phone: "05446-222299", schemes: "Free legal help for RTI & public interest cases" },
    ],
  },
];

const SAMPLE_QUESTIONS = [
  {
    tag: "PMAY-G / Housing",
    q: "Please provide the complete beneficiary list for PMAY-G Phase [II/III] in [BLOCK] for FY 2023-24, including Aadhaar-linked account numbers, instalment amounts disbursed, and physical verification photographs.",
  },
  {
    tag: "Roads / PMGSY",
    q: "Provide the DPR (Detailed Project Report), Technical Sanction order, contractor agreement, work completion certificate, and all payment vouchers for [ROAD NAME] under PMGSY Phase [III] in [BLOCK].",
  },
  {
    tag: "Water Supply / JJM",
    q: "How many households in [VILLAGE], [BLOCK] have functional tap water connections under Jal Jeevan Mission as of [DATE]? Provide the beneficiary list and quality test reports for the water source.",
  },
  {
    tag: "Health / NHM",
    q: "Provide the sanctioned cost, construction progress reports, inspection reports, and payment details for [PHC/CHC/Sub Centre] construction in [VILLAGE] under NHM for FY [YEAR].",
  },
  {
    tag: "MGNREGA",
    q: "Provide the muster rolls, work completion certificates, and wage payment details for MGNREGA works in [VILLAGE] Gram Panchayat, [BLOCK] for FY 2023-24. Also provide the social audit report.",
  },
  {
    tag: "Education / Schools",
    q: "Provide the sanctioned cost, agency, work order, and stage-wise inspection reports for [SCHOOL BUILDING / CLASSROOM / KITCHEN] construction in [SCHOOL NAME], [VILLAGE] under Samagra Shiksha.",
  },
  {
    tag: "Complaint follow-up",
    q: "What action was taken on the grievance/complaint registered on Jansunwai portal with reference number [REF NO] dated [DATE]? Provide a copy of the inquiry report and action taken report.",
  },
];

const EXEMPTIONS = [
  { item: "Cabinet notes and deliberations of the Council of Ministers (until a decision is taken)", sub: "Section 8(1)(i)" },
  { item: "Information that would prejudice national security, sovereignty, or strategic interest", sub: "Section 8(1)(a)" },
  { item: "Information received in confidence from a foreign government", sub: "Section 8(1)(b)" },
  { item: "Personal information with no public interest — e.g., a private individual's salary", sub: "Section 8(1)(j)" },
  { item: "Trade secrets / commercial confidence of third parties (but public contracts can still be accessed)", sub: "Section 8(1)(d)" },
  { item: "Information that would impede investigation or prosecution of offenders", sub: "Section 8(1)(h)" },
];

const USEFUL_LINKS = [
  { label: "RTI Online Portal (Central Govt)", url: "https://rtionline.gov.in", note: "File RTI for PMGSY, NHM, PMAY, central ministries" },
  { label: "UP Jansunwai — State Online RTI", url: "https://jansunwai.up.nic.in", note: "File RTI for all UP state departments" },
  { label: "Central Information Commission (CIC)", url: "https://cic.gov.in", note: "Second appeal for central govt RTI matters" },
  { label: "UP State Information Commission (UPSIC)", url: "https://upsic.up.nic.in", note: "Second appeal for UP state matters" },
  { label: "CAG Reports — Uttar Pradesh", url: "https://cag.gov.in/en/state/uttar-pradesh", note: "Audit reports and budget utilisation records for UP schemes" },
  { label: "MGNREGA MIS — Track Muster Rolls", url: "https://nreganet.nic.in", note: "Public MGNREGA data — muster rolls, expenditure" },
  { label: "PM Awas Gramin — Beneficiary Search", url: "https://pmayg.nic.in", note: "Search PMAY-G beneficiaries by state/district" },
  { label: "JJM Dashboard — Household Connections", url: "https://ejalshakti.gov.in/jjmreport", note: "Check JJM tap connections by village" },
];

const RTI_TEMPLATE = `TO,
The Public Information Officer (PIO),
[Department Name],
[Office Address],
[District: Sonbhadra, UP - 231216]

Subject: Application under Right to Information Act, 2005

Sir/Madam,

I, [YOUR FULL NAME], residing at [YOUR FULL ADDRESS], [PIN CODE], hereby request the following information under Section 6(1) of the Right to Information Act, 2005:

1. [FIRST SPECIFIC QUESTION — be precise and factual]

2. [SECOND SPECIFIC QUESTION]

3. [THIRD SPECIFIC QUESTION, if any]

The fee of ₹10/- is enclosed herewith by way of [Indian Postal Order / Court Fee Stamp / Online Payment] No. [RECEIPT NO], dated [DATE].

I am a citizen of India. The information sought is not covered by any of the exemptions listed under Section 8 of the RTI Act.

If the information is held by another public authority, please transfer this application under Section 6(3) of the RTI Act within 5 days and inform me accordingly.

Date: [DATE]
Place: [PLACE]

Yours faithfully,
[YOUR FULL NAME]
[MOBILE NUMBER]
[EMAIL, if any]

Enclosure:
1. Fee payment proof
2. [Any supporting document, if relevant]`;

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <Button variant="outline" size="sm" onClick={handleCopy} className="gap-1.5 shrink-0">
      {copied ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copied!" : "Copy"}
    </Button>
  );
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border rounded-lg overflow-hidden">
      <button
        className="w-full flex items-center justify-between px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
        onClick={() => setOpen(o => !o)}
      >
        <span className="font-semibold text-sm">{title}</span>
        {open ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
      </button>
      {open && <div className="px-4 py-3">{children}</div>}
    </div>
  );
}

export default function RTIGuide() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-primary">RTI Filing Guide</h1>
        <p className="text-muted-foreground">
          Your right to information — how to file, follow up, and appeal for government project data in Sonbhadra
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Clock,         label: "PIO response deadline", value: "30 days",   color: "text-primary" },
          { icon: IndianRupee,   label: "Application fee",        value: "₹10",      color: "text-primary" },
          { icon: FileText,      label: "Appeal levels",          value: "2 levels", color: "text-amber-600" },
          { icon: ShieldAlert,   label: "Max PIO penalty",        value: "₹25,000",  color: "text-destructive" },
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
          <CardTitle>Step-by-Step RTI Process</CardTitle>
          <CardDescription>Under the Right to Information Act, 2005</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {STEPS.map((s, idx) => (
            <div key={s.step} className="flex gap-4">
              <div className="shrink-0 flex flex-col items-center gap-1">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white bg-primary">
                  {s.step}
                </div>
                {idx < STEPS.length - 1 && <div className="w-0.5 flex-1 min-h-[20px] bg-border" />}
              </div>
              <div className="space-y-1.5 pb-4">
                <p className="font-semibold">{s.title}</p>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
                <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded px-3 py-2">
                  <AlertCircle className="h-3.5 w-3.5 text-amber-600 mt-0.5 shrink-0" />
                  <p className="text-xs text-amber-800">{s.tip}</p>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Application template */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <CardTitle className="flex items-center gap-2"><FileText className="h-4 w-4" /> RTI Application Template</CardTitle>
              <CardDescription>Copy this template, fill in the bracketed fields, and attach the ₹10 fee</CardDescription>
            </div>
            <CopyButton text={RTI_TEMPLATE} />
          </div>
        </CardHeader>
        <CardContent>
          <pre className="text-xs font-mono bg-muted/40 rounded-lg p-4 whitespace-pre-wrap leading-relaxed border text-foreground/80 select-all">{RTI_TEMPLATE}</pre>
          <p className="text-xs text-muted-foreground mt-2">Replace all text inside [BRACKETS] with your actual details. File in Hindi if the department is a state body.</p>
        </CardContent>
      </Card>

      {/* Sample questions */}
      <Card>
        <CardHeader>
          <CardTitle>Sample RTI Questions for Sonbhadra Schemes</CardTitle>
          <CardDescription>Click "Copy" on any question and adapt it for your application</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {SAMPLE_QUESTIONS.map((q, i) => (
            <div key={i} className="flex items-start gap-3 p-3 bg-muted/20 rounded-md border">
              <div className="flex-1 min-w-0">
                <Badge variant="outline" className="mb-1.5 text-xs">{q.tag}</Badge>
                <p className="text-sm font-mono text-muted-foreground leading-relaxed">{q.q}</p>
              </div>
              <CopyButton text={q.q} />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* PIO contacts — accordion by category */}
      <div>
        <h2 className="text-xl font-semibold mb-3 flex items-center gap-2"><Building2 className="h-5 w-5" /> PIO Contacts — Sonbhadra</h2>
        <div className="space-y-2">
          {PIO_CONTACTS.map(cat => (
            <Accordion key={cat.category} title={cat.category} defaultOpen={cat.category === "District Administration"}>
              <div className="space-y-3">
                {cat.contacts.map(c => (
                  <div key={c.role} className="text-sm border-b pb-3 last:border-0 last:pb-0">
                    <p className="font-medium">{c.role}</p>
                    <p className="text-muted-foreground text-xs mt-0.5">{c.address}</p>
                    <div className="flex flex-wrap gap-3 mt-1">
                      <span className="text-xs text-primary font-medium">📞 {c.phone}</span>
                      <span className="text-xs text-muted-foreground">Schemes: {c.schemes}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Accordion>
          ))}
        </div>
      </div>

      {/* Exemptions + Denial guide — two column */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Exemptions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base"><ShieldAlert className="h-4 w-4 text-destructive" /> What You Cannot Get Under RTI</CardTitle>
            <CardDescription>Common exemptions under Section 8 of RTI Act 2005</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {EXEMPTIONS.map((e, i) => (
              <div key={i} className="flex items-start gap-2 text-sm">
                <span className="text-destructive mt-0.5 shrink-0">✗</span>
                <div>
                  <span className="text-muted-foreground">{e.item}</span>
                  <Badge variant="outline" className="ml-2 text-xs">{e.sub}</Badge>
                </div>
              </div>
            ))}
            <p className="text-xs text-muted-foreground pt-2 border-t">Note: Public interest can override many exemptions (Section 8(2)). Information about corruption or human rights violations often overrides Section 8(1)(j).</p>
          </CardContent>
        </Card>

        {/* If denied */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base"><HelpCircle className="h-4 w-4 text-amber-600" /> If Your RTI Is Denied</CardTitle>
            <CardDescription>Step-by-step escalation path</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { step: "PIO denies or ignores (30 days)", action: "File First Appeal with the First Appellate Authority (FAA) in same department. No fee. 30-day window.", arrow: true },
              { step: "FAA denies or ignores (30–45 days)", action: "File Second Appeal with UP SIC or CIC. Within 90 days of FAA order. Submit copies of all prior correspondence.", arrow: true },
              { step: "Information Commission", action: "Can impose ₹250/day penalty on PIO (max ₹25,000) and recommend disciplinary proceedings.", arrow: true },
              { step: "Still denied — High Court Writ", action: "File a Writ Petition (Article 226) in Allahabad High Court. Contact DLSA Robertsganj for free legal help.", arrow: false },
            ].map((s, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center text-xs font-bold text-amber-800 shrink-0">{i + 1}</div>
                  {s.arrow && <div className="w-0.5 h-4 bg-amber-200 mt-1" />}
                </div>
                <div className="pb-2">
                  <p className="text-xs font-semibold text-amber-800">{s.step}</p>
                  <p className="text-xs text-muted-foreground">{s.action}</p>
                </div>
              </div>
            ))}
            <div className="bg-blue-50 border border-blue-100 rounded p-3 text-xs text-blue-800">
              <span className="font-semibold">Free legal help: </span>
              DLSA Robertsganj — 05446-222299. Free for BPL / SC / ST / women / disabled citizens.
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Useful portals */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><ExternalLink className="h-4 w-4" /> Online RTI Portals & Verification Links</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 gap-3">
            {USEFUL_LINKS.map(l => (
              <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer"
                className="flex items-start gap-2 p-3 border rounded-md hover:border-primary hover:bg-muted/20 transition-colors group">
                <ExternalLink className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-sm font-medium text-primary leading-snug">{l.label}</p>
                  <p className="text-xs text-muted-foreground">{l.note}</p>
                </div>
              </a>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <Card className="border-amber-200 bg-amber-50">
        <CardContent className="pt-4 text-sm text-amber-900 space-y-1">
          <p className="font-semibold flex items-center gap-2"><AlertCircle className="h-4 w-4" /> Disclaimer</p>
          <p>This guide is for general information only and does not constitute legal advice. RTI procedures and fee structures may change — always verify with the latest RTI Act guidelines or the official RTI Online portal. PIO contact details are based on publicly available records and may be outdated due to officer transfers. For complex cases or free legal assistance, contact the <strong>District Legal Services Authority (DLSA), Robertsganj — 05446-222299</strong>.</p>
        </CardContent>
      </Card>
    </div>
  );
}
