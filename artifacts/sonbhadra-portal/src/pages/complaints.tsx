import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ExternalLink, Phone, AlertCircle, Shield, Zap, Droplets, FileText, Users, Car } from "lucide-react";

interface GrievanceItem {
  name: string;
  description: string;
  website: string;
  helpline?: string;
  type: "primary" | "secondary";
}

interface GrievanceCategory {
  title: string;
  icon: React.ReactNode;
  color: string;
  items: GrievanceItem[];
}

const GRIEVANCE_CATEGORIES: GrievanceCategory[] = [
  {
    title: "Government Grievance Portals",
    icon: <Shield className="h-5 w-5" />,
    color: "bg-blue-50 border-blue-200",
    items: [
      {
        name: "CM Helpline (Jansunwai) — 1076",
        description: "Chief Minister's public complaint portal for Uttar Pradesh. Submit grievances against any UP government department. Track resolution online.",
        website: "https://jansunwai.up.nic.in",
        helpline: "1076",
        type: "primary"
      },
      {
        name: "CPGRAMS — Central Grievance Portal",
        description: "Centralised Public Grievance Redress and Monitoring System for central government departments. Track complaint status online.",
        website: "https://pgportal.gov.in",
        helpline: "1800-11-5400",
        type: "primary"
      },
      {
        name: "District Collectorate Sonbhadra",
        description: "Direct contact with district administration for urgent local governance issues. Visit or contact the office of the District Magistrate.",
        website: "https://sonbhadra.nic.in",
        helpline: "05446-222299",
        type: "secondary"
      },
      {
        name: "Public Services Guarantee Portal (UP)",
        description: "Grievances related to UP government services covered under the Public Services Guarantee Act 2010.",
        website: "https://jansunwai.up.nic.in",
        type: "secondary"
      },
    ]
  },
  {
    title: "Emergency & Police",
    icon: <Phone className="h-5 w-5" />,
    color: "bg-red-50 border-red-200",
    items: [
      {
        name: "Police Emergency — 112",
        description: "All-in-one emergency number for police, ambulance, and fire services. Available 24x7 across Uttar Pradesh.",
        website: "https://up112.gov.in",
        helpline: "112",
        type: "primary"
      },
      {
        name: "UP Police Online Complaint",
        description: "File non-emergency police complaints online. Track FIR status and report cybercrime, missing persons, and other matters.",
        website: "https://uppolice.gov.in",
        helpline: "1090",
        type: "primary"
      },
      {
        name: "Women Helpline — 1090",
        description: "Dedicated helpline for women's safety complaints in Uttar Pradesh. Available 24x7.",
        website: "https://mahilasamman.up.gov.in",
        helpline: "1090",
        type: "primary"
      },
      {
        name: "National Cyber Crime Portal",
        description: "Report online financial fraud, cybercrime, and internet-related offences. Cases are escalated to local police.",
        website: "https://cybercrime.gov.in",
        helpline: "1930",
        type: "secondary"
      },
      {
        name: "Anti-Corruption Helpline",
        description: "Report bribery and public officials misconduct to the Vigilance Establishment UP.",
        website: "https://vigilance.up.gov.in",
        helpline: "1064",
        type: "secondary"
      },
    ]
  },
  {
    title: "Electricity Complaints",
    icon: <Zap className="h-5 w-5" />,
    color: "bg-yellow-50 border-yellow-200",
    items: [
      {
        name: "UPPCL Grievance Portal",
        description: "Uttar Pradesh Power Corporation Limited — complaints about outages, billing disputes, new connections, and meter issues.",
        website: "https://uppcl.org",
        helpline: "1912",
        type: "primary"
      },
      {
        name: "UPPCL Consumer App (jhatpat.co.in)",
        description: "Online new electricity connection, load enhancement, and name change requests for UP consumers.",
        website: "https://jhatpat.upenergy.in",
        type: "secondary"
      },
      {
        name: "NTPC Grievance (for NTPC Township)",
        description: "NTPC colony and township electricity and civic service complaints for Vindhyachal and Rihand areas.",
        website: "https://www.ntpc.co.in",
        helpline: "05441-250100",
        type: "secondary"
      },
    ]
  },
  {
    title: "Water & Sanitation",
    icon: <Droplets className="h-5 w-5" />,
    color: "bg-cyan-50 border-cyan-200",
    items: [
      {
        name: "UP Jal Nigam Complaint",
        description: "Water supply and sewerage complaints for Uttar Pradesh. Handles JJM piped water scheme issues, handpump repairs, and drainage problems.",
        website: "https://jaljeevanmission.up.gov.in",
        helpline: "18001800151",
        type: "primary"
      },
      {
        name: "Jal Jeevan Mission Helpline",
        description: "Central scheme helpline for household tap water connection (Har Ghar Jal) issues.",
        website: "https://ejalshakti.gov.in",
        helpline: "1916",
        type: "secondary"
      },
      {
        name: "Swachh Bharat — SBM Complaint",
        description: "Complaints about open defecation, public toilet non-functionality, and sanitation issues under Swachh Bharat Mission.",
        website: "https://sbm.gov.in",
        type: "secondary"
      },
    ]
  },
  {
    title: "Roads & Transport",
    icon: <Car className="h-5 w-5" />,
    color: "bg-green-50 border-green-200",
    items: [
      {
        name: "UP PWD Road Complaint",
        description: "State and major district road complaints — potholes, road damage, unsafe road conditions in Sonbhadra.",
        website: "https://uppwd.up.nic.in",
        helpline: "1800-180-0115",
        type: "primary"
      },
      {
        name: "NHAI National Highway Complaint",
        description: "National Highway (NH-75E and others) related complaints — road quality, signage, toll issues.",
        website: "https://nhai.gov.in",
        helpline: "1033",
        type: "primary"
      },
      {
        name: "UPSRTC Bus Complaint",
        description: "Uttar Pradesh State Road Transport Corporation — bus service and conductor complaints.",
        website: "https://upsrtc.com",
        helpline: "0522-2622666",
        type: "secondary"
      },
      {
        name: "Indian Railways Complaint (Rail Madad)",
        description: "Complaints about railway stations (Robertsganj, Chopan, Obra, Shaktinagar) and train services.",
        website: "https://railmadad.indianrailways.gov.in",
        helpline: "139",
        type: "secondary"
      },
    ]
  },
  {
    title: "Public Services & Welfare",
    icon: <Users className="h-5 w-5" />,
    color: "bg-purple-50 border-purple-200",
    items: [
      {
        name: "Health Complaint — NHM UP",
        description: "Complaints about government hospitals, PHCs, CHCs, and health worker conduct in Uttar Pradesh.",
        website: "https://swasthup.gov.in",
        helpline: "104",
        type: "primary"
      },
      {
        name: "Child Helpline",
        description: "Report child labour, child abuse, or missing children. Available 24x7 across India.",
        website: "https://cara.nic.in",
        helpline: "1098",
        type: "primary"
      },
      {
        name: "PM Kisan Helpline",
        description: "Complaints and queries about PM Kisan Samman Nidhi payments for registered farmers.",
        website: "https://pmkisan.gov.in",
        helpline: "155261",
        type: "secondary"
      },
      {
        name: "PDS / Ration Shop Complaint",
        description: "Complaints about ration distribution, dealer misconduct, or missing ration card benefits.",
        website: "https://fcs.up.gov.in",
        helpline: "1800-1800-150",
        type: "secondary"
      },
      {
        name: "Ayushman Bharat Helpline",
        description: "PMJAY health insurance — denial of treatment, empanelled hospital complaints.",
        website: "https://pmjay.gov.in",
        helpline: "14555",
        type: "secondary"
      },
      {
        name: "Education Complaint — Samagra Shiksha UP",
        description: "School teacher absence, mid-day meal issues, and basic education grievances.",
        website: "https://ssp.up.gov.in",
        helpline: "1800-180-5310",
        type: "secondary"
      },
    ]
  },
  {
    title: "Land, Mining & Environment",
    icon: <FileText className="h-5 w-5" />,
    color: "bg-orange-50 border-orange-200",
    items: [
      {
        name: "Bhulekh — Land Record Complaint",
        description: "Complaints about land record errors, mutation disputes, and tehsil revenue office issues.",
        website: "https://upbhulekh.gov.in",
        helpline: "0522-2217145",
        type: "primary"
      },
      {
        name: "UP Mining Department (e-Khanij)",
        description: "Illegal mining, royalty disputes, and sand/stone quarry complaints in Sonbhadra.",
        website: "https://upminings.gov.in",
        helpline: "0522-2237582",
        type: "primary"
      },
      {
        name: "UP Pollution Control Board",
        description: "Industrial pollution, effluent discharge, air quality complaints about factories and power plants.",
        website: "https://uppcb.com",
        helpline: "1800-180-5190",
        type: "secondary"
      },
      {
        name: "National Green Tribunal",
        description: "Environmental grievances against large projects. Relevant to mining, thermal plants, and river pollution in Sonbhadra.",
        website: "https://greentribunal.gov.in",
        type: "secondary"
      },
    ]
  },
];

export default function Complaints() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary" data-testid="title-complaints">Official Grievance Directory</h1>
        <p className="text-muted-foreground">Verified channels to file complaints with government authorities</p>
      </div>

      <Alert className="border-blue-300 bg-blue-50 text-blue-900">
        <AlertCircle className="h-4 w-4 text-blue-600" />
        <AlertTitle className="text-blue-800 font-semibold">How to File Official Complaints</AlertTitle>
        <AlertDescription className="text-xs leading-relaxed space-y-1">
          <p>This directory lists <strong>official government grievance systems</strong>. Use these portals to file complaints that will be tracked and actioned by authorities.</p>
          <p>This portal does <strong>not</strong> collect or process complaints. All links below are to official government or PSU websites.</p>
          <p>For the fastest response: use <strong>CM Helpline 1076</strong> (Jansunwai) for UP government issues, or <strong>CPGRAMS</strong> for central government issues.</p>
        </AlertDescription>
      </Alert>

      <div className="grid gap-2 md:grid-cols-3 lg:grid-cols-4">
        <a href="tel:1076" className="flex items-center gap-3 p-3 rounded-lg border-2 border-blue-400 bg-blue-50 hover:bg-blue-100 transition-colors">
          <Phone className="h-5 w-5 text-blue-600 flex-shrink-0" />
          <div>
            <div className="font-bold text-blue-900 text-sm">CM Helpline</div>
            <div className="text-blue-700 font-mono text-lg font-bold">1076</div>
          </div>
        </a>
        <a href="tel:112" className="flex items-center gap-3 p-3 rounded-lg border-2 border-red-400 bg-red-50 hover:bg-red-100 transition-colors">
          <Phone className="h-5 w-5 text-red-600 flex-shrink-0" />
          <div>
            <div className="font-bold text-red-900 text-sm">Emergency</div>
            <div className="text-red-700 font-mono text-lg font-bold">112</div>
          </div>
        </a>
        <a href="tel:1090" className="flex items-center gap-3 p-3 rounded-lg border-2 border-pink-400 bg-pink-50 hover:bg-pink-100 transition-colors">
          <Phone className="h-5 w-5 text-pink-600 flex-shrink-0" />
          <div>
            <div className="font-bold text-pink-900 text-sm">Women Helpline</div>
            <div className="text-pink-700 font-mono text-lg font-bold">1090</div>
          </div>
        </a>
        <a href="tel:1912" className="flex items-center gap-3 p-3 rounded-lg border-2 border-yellow-400 bg-yellow-50 hover:bg-yellow-100 transition-colors">
          <Phone className="h-5 w-5 text-yellow-600 flex-shrink-0" />
          <div>
            <div className="font-bold text-yellow-900 text-sm">Electricity</div>
            <div className="text-yellow-700 font-mono text-lg font-bold">1912</div>
          </div>
        </a>
      </div>

      <div className="space-y-6">
        {GRIEVANCE_CATEGORIES.map((category) => (
          <Card key={category.title} className={`border-2 ${category.color}`}>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                {category.icon}
                {category.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2">
                {category.items.map((item) => (
                  <div key={item.name} className={`p-3 rounded-md border bg-white space-y-2 ${item.type === "primary" ? "border-gray-300 shadow-sm" : "border-gray-200"}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-semibold text-sm leading-tight">{item.name}</div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        {item.type === "primary" && (
                          <Badge variant="default" className="text-xs px-1.5 py-0">Key</Badge>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                    <div className="flex items-center gap-3 pt-1">
                      {item.helpline && (
                        <a href={`tel:${item.helpline}`} className="flex items-center gap-1 text-xs font-mono font-bold text-primary hover:underline">
                          <Phone className="h-3 w-3" />
                          {item.helpline}
                        </a>
                      )}
                      <a
                        href={item.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary hover:underline transition-colors"
                      >
                        <ExternalLink className="h-3 w-3" />
                        {item.website.replace("https://", "").replace("http://", "")}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border border-amber-200 bg-amber-50">
        <CardHeader>
          <CardTitle className="text-sm text-amber-900">Tips for Effective Complaint Filing</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="text-xs text-amber-800 space-y-1.5 list-disc list-inside">
            <li>Note down your complaint/reference number — all portals issue one. Track using it.</li>
            <li>Take photographs of the issue (road damage, broken infrastructure) before filing.</li>
            <li>Mention your block, village, and gram panchayat for faster routing to correct officer.</li>
            <li>If no resolution in 30 days on Jansunwai, escalate to second appeal on the same portal.</li>
            <li>Under RTI Act 2005, you can request information about action taken on your complaint.</li>
            <li>For legal action, consult the District Legal Services Authority (DLSA) — free services for BPL citizens.</li>
          </ul>
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground text-center pb-4">
        All links lead to official government websites. Last directory review: June 2026. Verify website URLs at <a href="https://sonbhadra.nic.in" target="_blank" rel="noopener noreferrer" className="underline">sonbhadra.nic.in</a>.
      </p>
    </div>
  );
}
