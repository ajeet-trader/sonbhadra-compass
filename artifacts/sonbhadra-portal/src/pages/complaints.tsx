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
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { PlusCircle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(20, "Please provide more details"),
  complainant_name: z.string().min(2, "Name is required"),
  contact: z.string().min(10, "Valid contact number required"),
  department: z.string().min(1, "Select a department"),
  block: z.string().min(1, "Select a block"),
  village: z.string().optional()
});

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
        toast({ title: "Complaint submitted", description: "Your issue has been logged successfully." });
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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary" data-testid="title-complaints">Citizen Complaints</h1>
          <p className="text-muted-foreground">Track and report civic issues in your area</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-new-complaint">
              <PlusCircle className="mr-2 h-4 w-4" /> New Complaint
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Submit a Complaint</DialogTitle>
              <DialogDescription>Please provide accurate details to help officials resolve the issue.</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField control={form.control} name="title" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Issue Title</FormLabel>
                    <FormControl><Input placeholder="Brief summary of the issue" {...field} /></FormControl>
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
                        <SelectItem value="Health">Health</SelectItem>
                        <SelectItem value="Education">Education</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="block" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Block</FormLabel>
                    <FormControl><Input placeholder="e.g. Robertsganj" {...field} /></FormControl>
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
                    <FormControl><Textarea placeholder="Provide detailed information..." className="min-h-[100px]" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="complainant_name" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Name</FormLabel>
                      <FormControl><Input placeholder="Full name" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="contact" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contact Number</FormLabel>
                      <FormControl><Input placeholder="10 digit number" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <Button type="submit" className="w-full" disabled={createMutation.isPending} data-testid="button-submit-complaint">
                  {createMutation.isPending ? "Submitting..." : "Submit Complaint"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {summaryLoading ? (
          <Skeleton className="h-24 w-full col-span-4" />
        ) : (
          <>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold">{summary?.total || 0}</div>
                <p className="text-sm text-muted-foreground">Total Complaints</p>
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
          <CardTitle>Recent Complaints</CardTitle>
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
                <div className="text-center py-8 text-muted-foreground">No complaints found.</div>
              ) : (
                complaints?.map(complaint => (
                  <div key={complaint.id} className="border rounded-lg p-4 space-y-3" data-testid={`card-complaint-${complaint.id}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-lg">{complaint.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {complaint.department} • {complaint.block}{complaint.village ? `, ${complaint.village}` : ""}
                        </p>
                      </div>
                      <Badge variant={getStatusBadge(complaint.status) as any}>{complaint.status}</Badge>
                    </div>
                    <p className="text-sm">{complaint.description}</p>
                    <div className="flex justify-between items-center text-xs text-muted-foreground pt-2 border-t">
                      <span>Reported by: {complaint.complainant_name}</span>
                      <span>{new Date(complaint.created_at).toLocaleDateString()}</span>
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
