import { useState } from "react";
import { useListComplaints, useCreateComplaint, useGetComplaintsSummary, getListComplaintsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { PlusCircle, AlertCircle, Phone } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(120),
  description: z.string().min(20, "Please provide more details (min 20 characters)").max(1000),
  complainant_name: z.string().min(2, "Name is required"),
  contact: z.string().min(10, "Valid 10-digit contact number required").max(10),
  department: z.string().min(1, "Select a department"),
  block: z.string().min(1, "Select a block"),
  village: z.string().optional()
});

const BLOCKS = ["Robertsganj","Obra","Chopan","Dudhi","Babhani","Ghorawal","Myorpur","Koni","Anpara","Shaktinagar"];

export default function Complaints() {
  const [filter, setFilter] = useState("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: summary, isLoading: summaryLoading } = useGetComplaintsSummary();
  const { data: complaints, isLoading: complaintsLoading } = useListComplaints(
    filter === "all" ? {} : { status: filter }
  );

  const createMutation = useCreateComplaint({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListComplaintsQueryKey() });
        toast({ title: "Grievance recorded", description: "Your issue has been logged. For official action use CM Helpline 1076 or jansunwai.up.nic.in" });
        setIsDialogOpen(false);
        form.reset();
      },
      onError: () => {
        toast({ title: "Submission failed", description: "Please try again later.", variant: "destructive" });
      }
    }
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "", description: "", complainant_name: "", contact: "", department: "", block: "", village: ""
    }
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    createMutation.mutate({ data: values });
  };

  const getStatusBadge = (status: string) => {
    switch(status.toLowerCase()) {
      case "resolved": return "default";
      case "in progress": return "secondary";
      case "pending": return "destructive";
      default: return "outline";
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Important disclaimer at the very top */}
      <Alert className="border-amber-300 bg-amber-50 text-amber-900">
        <AlertCircle className="h-4 w-4 text-amber-600" />
        <AlertTitle className="text-amber-800 font-semibold">Important Notice</AlertTitle>
        <AlertDescription className="text-xs leading-relaxed space-y-2">
          <p>Complaints submitted here are <strong>NOT filed with any government authority</strong> and do not constitute an official grievance. This is a civic record-keeping tool only.</p>
          <p>For <strong>official grievances</strong>, please use:
            <span className="font-semibold"> CM Helpline 1076</span> ·
            <a href="https://jansunwai.up.nic.in" target="_blank" rel="noopener noreferrer" className="underline ml-1">jansunwai.up.nic.in</a> ·
            <span className="font-semibold ml-1">District Collectorate: 05446-222299</span>
          </p>
          <p>This portal does not verify complaints. <strong>Do not include names of individuals</strong> in your complaint — describe the issue and location only. Content is citizen-submitted and not endorsed by this portal.</p>
        </AlertDescription>
      </Alert>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary" data-testid="title-complaints">Citizen Grievance Log</h1>
          <p className="text-muted-foreground">Record civic infrastructure issues · For official filing use CM Helpline 1076</p>
        </div>
        <div className="flex items-center gap-2">
          <a href="tel:1076">
            <Button variant="outline" size="sm" className="gap-2">
              <Phone className="h-3 w-3" /> CM Helpline 1076
            </Button>
          </a>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-new-complaint">
                <PlusCircle className="mr-2 h-4 w-4" /> Log Issue
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Log a Civic Issue</DialogTitle>
                <DialogDescription className="text-xs leading-relaxed space-y-1">
                  <span className="block font-semibold text-amber-700">⚠ Do not name any individual (official or citizen) in your complaint. Describe the issue and location only.</span>
                  <span className="block">Your contact details are kept private and will not be shown publicly.</span>
                  <span className="block">This is NOT an official government complaint. Use <a href="https://jansunwai.up.nic.in" target="_blank" rel="noopener noreferrer" className="underline text-primary">jansunwai.up.nic.in</a> for official grievances.</span>
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField control={form.control} name="title" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Issue Title</FormLabel>
                      <FormControl><Input placeholder="e.g. Road damaged near market area" {...field} /></FormControl>
                      <FormDescription className="text-xs text-amber-700">Do not include any person's name</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="department" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Department</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select Department" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="PWD">PWD (Roads)</SelectItem>
                          <SelectItem value="Jal Nigam">Jal Nigam (Water)</SelectItem>
                          <SelectItem value="Panchayati Raj">Panchayati Raj</SelectItem>
                          <SelectItem value="Health">Health Department</SelectItem>
                          <SelectItem value="Education">Education Department</SelectItem>
                          <SelectItem value="Electricity">Electricity (UPPCL)</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="block" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Block</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select Block" /></SelectTrigger></FormControl>
                        <SelectContent>
                          {BLOCKS.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="village" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Village / Area (Optional)</FormLabel>
                      <FormControl><Input placeholder="Specific location" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="description" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl><Textarea placeholder="Describe the issue and its impact — do not name individuals..." className="min-h-[100px]" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="complainant_name" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Name</FormLabel>
                        <FormControl><Input placeholder="Full name" {...field} /></FormControl>
                        <FormDescription className="text-xs text-muted-foreground">Kept private</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="contact" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Contact Number</FormLabel>
                        <FormControl><Input placeholder="10 digit number" maxLength={10} {...field} /></FormControl>
                        <FormDescription className="text-xs text-muted-foreground">Kept private</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                  <Button type="submit" className="w-full" disabled={createMutation.isPending} data-testid="button-submit-complaint">
                    {createMutation.isPending ? "Submitting..." : "Log Issue"}
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {summaryLoading ? (
          <Skeleton className="h-24 w-full col-span-4" />
        ) : (
          <>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold">{summary?.total || 0}</div>
                <p className="text-sm text-muted-foreground">Total Logged</p>
              </CardContent>
            </Card>
            {summary?.by_status.map(s => (
              <Card key={s.label}>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">{s.count}</div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                </CardContent>
              </Card>
            ))}
          </>
        )}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Issue Log</CardTitle>
            <CardDescription>Citizen-submitted · Complainant details are kept private · Unverified content</CardDescription>
          </div>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent>
          {complaintsLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => <Skeleton key={i} className="h-24 w-full" />)}
            </div>
          ) : (
            <div className="space-y-4">
              {complaints?.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No issues logged yet.</div>
              ) : (
                complaints?.map(complaint => (
                  <div key={complaint.id} className="border rounded-lg p-4 space-y-3" data-testid={`card-complaint-${complaint.id}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-base">{complaint.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {complaint.department} · {complaint.block}{complaint.village ? `, ${complaint.village}` : ""}
                        </p>
                      </div>
                      <Badge variant={getStatusBadge(complaint.status) as any}>{complaint.status}</Badge>
                    </div>
                    <p className="text-sm">{complaint.description}</p>
                    <div className="flex justify-between items-center text-xs text-muted-foreground pt-2 border-t">
                      <span>Logged by: Anonymous Citizen</span>
                      <span>{new Date(complaint.created_at).toLocaleDateString("en-IN")}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
