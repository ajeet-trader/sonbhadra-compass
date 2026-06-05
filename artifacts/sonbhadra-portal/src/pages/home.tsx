import React from "react";
import { useGetDistrictOverview, useGetProjectsSummary, useGetRiskIndicators } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { ArrowRight, MapPin, Building2, AlertTriangle, MessageSquareWarning } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: overview, isLoading: overviewLoading } = useGetDistrictOverview();
  const { data: projectsSummary, isLoading: projectsLoading } = useGetProjectsSummary();
  const { data: risks, isLoading: risksLoading } = useGetRiskIndicators();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary" data-testid="text-home-title">Sonbhadra District</h1>
        <p className="text-muted-foreground max-w-3xl" data-testid="text-home-subtitle">
          Civic accountability and transparency dashboard tracking government projects, elected representatives, and public infrastructure.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card data-testid="card-overview-population">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Population</CardTitle>
            <UsersIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {overviewLoading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <div className="text-2xl font-bold">{overview?.population.toLocaleString('en-IN')}</div>
            )}
            <p className="text-xs text-muted-foreground">Across {overview?.blocks} blocks</p>
          </CardContent>
        </Card>
        
        <Card data-testid="card-overview-budget">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Project Budget</CardTitle>
            <IndianRupeeIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {overviewLoading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <div className="text-2xl font-bold">₹{overview?.total_budget_crore.toLocaleString('en-IN')} Cr</div>
            )}
            <p className="text-xs text-muted-foreground">
              ₹{overview?.spent_budget_crore.toLocaleString('en-IN')} Cr spent ({overview ? Math.round((overview.spent_budget_crore / overview.total_budget_crore) * 100) : 0}%)
            </p>
          </CardContent>
        </Card>

        <Card data-testid="card-overview-projects">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {overviewLoading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <div className="text-2xl font-bold">{overview?.active_projects.toLocaleString('en-IN')}</div>
            )}
            <p className="text-xs text-muted-foreground">Out of {overview?.total_projects} total</p>
          </CardContent>
        </Card>

        <Card data-testid="card-overview-risk" className="border-accent">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-accent">Delayed Projects</CardTitle>
            <AlertTriangle className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            {risksLoading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <div className="text-2xl font-bold text-accent">{risks?.summary.total_delayed}</div>
            )}
            <p className="text-xs text-muted-foreground">Require immediate attention</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-full md:col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Quick Access</CardTitle>
            <CardDescription>Navigate to key sections of the transparency portal</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <Link href="/projects" className="group">
              <div className="flex items-center justify-between rounded-lg border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none group-hover:text-primary">Development Projects</p>
                  <p className="text-sm text-muted-foreground">Track all public works</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
              </div>
            </Link>
            <Link href="/governance" className="group">
              <div className="flex items-center justify-between rounded-lg border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none group-hover:text-primary">Governance Directory</p>
                  <p className="text-sm text-muted-foreground">Find public officials</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
              </div>
            </Link>
            <Link href="/complaints" className="group">
              <div className="flex items-center justify-between rounded-lg border p-4 hover:border-accent hover:bg-accent/10 transition-colors">
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none group-hover:text-accent">Citizen Complaints</p>
                  <p className="text-sm text-muted-foreground">Submit and track issues</p>
                </div>
                <MessageSquareWarning className="h-4 w-4 text-muted-foreground group-hover:text-accent" />
              </div>
            </Link>
            <Link href="/ai-assistant" className="group">
              <div className="flex items-center justify-between rounded-lg border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none group-hover:text-primary">AI Assistant</p>
                  <p className="text-sm text-muted-foreground">Ask questions in plain language</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
              </div>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function UsersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IndianRupeeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 3h12" />
      <path d="M6 8h12" />
      <path d="m6 13 8.5 8" />
      <path d="M6 13h3" />
      <path d="M9 13c6.667 0 6.667-10 0-10" />
    </svg>
  );
}
