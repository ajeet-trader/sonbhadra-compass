import { useState } from "react";
import { useGetGovernanceHierarchy, useListOfficials } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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
        <p className="text-muted-foreground">Directory of public officials and administrative structure</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card data-testid="card-hierarchy-tehsils">
          <CardHeader>
            <CardTitle>Tehsils</CardTitle>
            <CardDescription>Sub-districts</CardDescription>
          </CardHeader>
          <CardContent>
            {hierarchyLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-3xl font-bold">{hierarchy?.tehsils.length || 0}</div>
            )}
          </CardContent>
        </Card>
        <Card data-testid="card-hierarchy-blocks">
          <CardHeader>
            <CardTitle>Development Blocks</CardTitle>
            <CardDescription>Rural administration</CardDescription>
          </CardHeader>
          <CardContent>
            {hierarchyLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-3xl font-bold">{hierarchy?.blocks.length || 0}</div>
            )}
          </CardContent>
        </Card>
        <Card data-testid="card-hierarchy-urban">
          <CardHeader>
            <CardTitle>Urban Bodies</CardTitle>
            <CardDescription>Municipalities</CardDescription>
          </CardHeader>
          <CardContent>
            {hierarchyLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-3xl font-bold">{hierarchy?.urban_bodies.length || 0}</div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Public Officials Directory</CardTitle>
            <CardDescription>
              All information sourced from official government channels · <strong>IAS/IPS officers are transferred frequently.</strong> Verify current postings at <a href="https://sonbhadra.nic.in" target="_blank" rel="noopener noreferrer" className="text-primary underline">sonbhadra.nic.in</a> · Only official office numbers shown, no personal contact details.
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
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Jurisdiction</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Office</TableHead>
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
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
