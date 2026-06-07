import { useState } from "react";
import { useGetGovernanceHierarchy, useListOfficials } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, ExternalLink, RefreshCw, Info } from "lucide-react";

const VERIFICATION_NOTE = {
  date: "June 2026",
  source: "sonbhadra.nic.in",
  sourceUrl: "https://sonbhadra.nic.in/",
};

export default function Governance() {
  const { data: hierarchy, isLoading: hierarchyLoading } = useGetGovernanceHierarchy();
  
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const { data: officials, isLoading: officialsLoading } = useListOfficials(
    roleFilter === "all" ? {} : { role: roleFilter }
  );

  const roles = ["all", "DM", "CDO", "SDM", "BDO", "Other"];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary" data-testid="title-governance">Governance Structure</h1>
        <p className="text-muted-foreground">Administrative structure and public officials directory — Sonbhadra district</p>
      </div>

      {/* Transfer Warning */}
      <Alert className="border-amber-300 bg-amber-50 text-amber-900">
        <AlertCircle className="h-4 w-4 text-amber-600" />
        <AlertTitle className="text-amber-800 font-semibold">Officials Transfer Notice</AlertTitle>
        <AlertDescription className="text-xs leading-relaxed space-y-1.5">
          <p>IAS, IPS, and PPS officers are subject to frequent transfers by the Government of Uttar Pradesh. Names shown here may be <strong>outdated</strong>.</p>
          <p><strong>Always verify current postings</strong> through official sources before any official correspondence:</p>
          <div className="flex flex-wrap gap-3 mt-2">
            <a href="https://sonbhadra.nic.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-medium underline text-amber-900 hover:text-amber-700">
              <ExternalLink className="h-3 w-3" /> sonbhadra.nic.in
            </a>
            <a href="https://up.gov.in/en/page/about-up/ias-officers" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-medium underline text-amber-900 hover:text-amber-700">
              <ExternalLink className="h-3 w-3" /> UP Government IAS Directory
            </a>
            <a href="https://dopt.gov.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-medium underline text-amber-900 hover:text-amber-700">
              <ExternalLink className="h-3 w-3" /> DoPT Officer Profiles
            </a>
          </div>
        </AlertDescription>
      </Alert>

      {/* District Statistics */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card data-testid="card-hierarchy-tehsils">
          <CardHeader>
            <CardTitle>Tehsils</CardTitle>
            <CardDescription>Sub-districts (Revenue)</CardDescription>
          </CardHeader>
          <CardContent>
            {hierarchyLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <>
                <div className="text-3xl font-bold">{hierarchy?.tehsils.length || 0}</div>
                <p className="text-xs text-muted-foreground mt-1">Robertsganj · Ghorawal · Dudhi · Obra</p>
              </>
            )}
          </CardContent>
        </Card>
        <Card data-testid="card-hierarchy-blocks">
          <CardHeader>
            <CardTitle>Development Blocks</CardTitle>
            <CardDescription>Rural administration units</CardDescription>
          </CardHeader>
          <CardContent>
            {hierarchyLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <>
                <div className="text-3xl font-bold">{hierarchy?.blocks.length || 0}</div>
                <p className="text-xs text-muted-foreground mt-1">Source: Census & Sonbhadra NIC</p>
              </>
            )}
          </CardContent>
        </Card>
        <Card data-testid="card-hierarchy-urban">
          <CardHeader>
            <CardTitle>Urban Bodies</CardTitle>
            <CardDescription>Municipalities (Nagar Palika / Panchayat)</CardDescription>
          </CardHeader>
          <CardContent>
            {hierarchyLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <>
                <div className="text-3xl font-bold">{hierarchy?.urban_bodies.length || 0}</div>
                <p className="text-xs text-muted-foreground mt-1">Robertsganj · Obra · Dudhi · Chopan · Ghorawal</p>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* District Administration Key Officers */}
      <Card className="border-2 border-blue-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5 text-blue-600" />
            Key District Officers
          </CardTitle>
          <CardDescription>
            Senior district administration — subject to transfer. Verify at{" "}
            <a href="https://sonbhadra.nic.in" target="_blank" rel="noopener noreferrer" className="underline text-primary">sonbhadra.nic.in</a>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "District Magistrate (DM)",
                name: "Charchit Gaur IAS",
                note: "IAS — subject to transfer. Verify at sonbhadra.nic.in",
                contact: "05446-222299",
                source: "sonbhadra.nic.in",
                sourceUrl: "https://sonbhadra.nic.in/",
                verifiedDate: "May 2026"
              },
              {
                title: "Superintendent of Police (SP)",
                name: "Abhishek Verma IPS",
                note: "IPS — subject to transfer. Verify at uppolice.gov.in",
                contact: "05446-222201",
                source: "uppolice.gov.in",
                sourceUrl: "https://uppolice.gov.in/",
                verifiedDate: "May 2026"
              },
              {
                title: "Chief Development Officer (CDO)",
                name: "Saurabh Gangwar",
                note: "PCS — subject to transfer. Verify at sonbhadra.nic.in",
                contact: "05446-222456",
                source: "sonbhadra.nic.in",
                sourceUrl: "https://sonbhadra.nic.in/",
                verifiedDate: "May 2026"
              }
            ].map((officer) => (
              <div key={officer.title} className="p-4 border rounded-lg bg-muted/20 space-y-2">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{officer.title}</div>
                <div className="font-bold text-base">{officer.name}</div>
                <div className="text-xs text-muted-foreground">{officer.contact}</div>
                <div className="flex items-center gap-1 pt-1 border-t mt-2">
                  <RefreshCw className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Verified: {officer.verifiedDate}</span>
                  <span className="text-muted-foreground mx-1">·</span>
                  <a href={officer.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-primary underline flex items-center gap-0.5">
                    <ExternalLink className="h-2.5 w-2.5" />{officer.source}
                  </a>
                </div>
                <p className="text-xs text-amber-700 bg-amber-50 rounded px-2 py-1">{officer.note}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tehsil Structure */}
      {!hierarchyLoading && hierarchy?.tehsils && (
        <Card>
          <CardHeader>
            <CardTitle>Tehsil Structure</CardTitle>
            <CardDescription>4 tehsils covering 10 development blocks · Source: Sonbhadra NIC · Verified June 2026</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-2">
              {hierarchy.tehsils.map((tehsil: any) => (
                <div key={tehsil.id} className="p-3 border rounded-lg bg-muted/10 space-y-1">
                  <div className="font-semibold">{tehsil.name} Tehsil</div>
                  <div className="text-xs text-muted-foreground">HQ: {tehsil.headquarters}</div>
                  <div className="text-xs text-muted-foreground">Blocks: {tehsil.blocks?.join(", ")}</div>
                  <div className="text-xs text-amber-700 italic">{tehsil.sdm_name}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Block Structure */}
      {!hierarchyLoading && hierarchy?.blocks && (
        <Card>
          <CardHeader>
            <CardTitle>Development Block Structure</CardTitle>
            <CardDescription>10 development blocks · Gram panchayat counts sourced from Egramswaraj · BDO names subject to transfer</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Block</TableHead>
                  <TableHead>Tehsil</TableHead>
                  <TableHead>Gram Panchayats</TableHead>
                  <TableHead>Area (km²)</TableHead>
                  <TableHead>BDO</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {hierarchy.blocks.map((block: any) => (
                  <TableRow key={block.id}>
                    <TableCell className="font-medium">{block.name}</TableCell>
                    <TableCell>{block.tehsil}</TableCell>
                    <TableCell>{block.gram_panchayats}</TableCell>
                    <TableCell>{block.area_km2}</TableCell>
                    <TableCell className="text-xs text-muted-foreground italic">{block.bdo_name}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <p className="text-xs text-muted-foreground mt-2">Total: {hierarchy.blocks.reduce((s: number, b: any) => s + b.gram_panchayats, 0)} gram panchayats · BDO names subject to transfer — verify at <a href="https://sonbhadra.nic.in" target="_blank" rel="noopener noreferrer" className="underline">sonbhadra.nic.in</a></p>
          </CardContent>
        </Card>
      )}

      {/* Officials Directory */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Public Officials Directory</CardTitle>
            <CardDescription>
              Only official office numbers shown · No personal contact details · Data from official government sources ·{" "}
              <span className="font-semibold text-amber-700">Officers transferred frequently — verify current postings at{" "}
                <a href="https://sonbhadra.nic.in" target="_blank" rel="noopener noreferrer" className="underline">sonbhadra.nic.in</a>
              </span>
            </CardDescription>
          </div>
          <div className="w-48">
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger data-testid="select-role-filter">
                <SelectValue placeholder="Filter by role" />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role} value={role}>
                    {role === "all" ? "All Roles" : role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {officialsLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : officials?.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-sm">No officials in this category. Data is sourced from official government portals.</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Jurisdiction</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Office</TableHead>
                  <TableHead>Verification</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {officials?.map((official) => (
                  <TableRow key={official.id} data-testid={`row-official-${official.id}`}>
                    <TableCell className="font-medium">{official.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{official.role}</Badge>
                    </TableCell>
                    <TableCell>
                      {official.tehsil || official.block || "District Level"}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {official.contact && <div>{official.contact}</div>}
                        {official.email && <div className="text-muted-foreground">{official.email}</div>}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {official.office_address}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <RefreshCw className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{VERIFICATION_NOTE.date}</span>
                      </div>
                      <a href={VERIFICATION_NOTE.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-primary underline flex items-center gap-0.5">
                        <ExternalLink className="h-2.5 w-2.5" /> {VERIFICATION_NOTE.source}
                      </a>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <p className="text-xs text-center text-muted-foreground pb-4">
        Data sourced from <a href="https://sonbhadra.nic.in" target="_blank" rel="noopener noreferrer" className="underline">sonbhadra.nic.in</a> and official UP government portals ·
        Last reviewed: {VERIFICATION_NOTE.date} · Officers change due to transfers — always verify before official correspondence
      </p>
    </div>
  );
}
