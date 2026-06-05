import { useState } from "react";
import { useListInfrastructure, useGetInfrastructureSummary } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function Infrastructure() {
  const [activeTab, setActiveTab] = useState("all");
  
  const { data: summary, isLoading: summaryLoading } = useGetInfrastructureSummary();
  const { data: infra, isLoading: infraLoading } = useListInfrastructure(
    activeTab === "all" ? {} : { type: activeTab }
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary" data-testid="title-infra">Public Infrastructure</h1>
        <p className="text-muted-foreground">Status of schools, hospitals, roads, and water projects</p>
      </div>

      {summaryLoading ? (
        <Skeleton className="h-32 w-full" />
      ) : (
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Total Assets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{summary?.total}</div>
            </CardContent>
          </Card>
          {summary?.by_type.map(type => (
            <Card key={type.label}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">{type.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{type.count}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Infrastructure Assets</CardTitle>
          <CardDescription>Detailed view of facilities across the district</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-6">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="School">Schools</TabsTrigger>
              <TabsTrigger value="Hospital">Hospitals</TabsTrigger>
              <TabsTrigger value="Road">Roads</TabsTrigger>
              <TabsTrigger value="Water">Water</TabsTrigger>
            </TabsList>
            
            {infraLoading ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <Skeleton key={i} className="h-32 w-full" />
                ))}
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {infra?.map(item => (
                  <Card key={item.id} data-testid={`card-infra-${item.id}`}>
                    <CardHeader className="pb-2 flex flex-row items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{item.name}</CardTitle>
                        <CardDescription>{item.block}, {item.village}</CardDescription>
                      </div>
                      <Badge variant="outline">{item.type}</Badge>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Status</span>
                        <span className="font-medium">{item.status}</span>
                      </div>
                      {item.capacity && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Capacity</span>
                          <span className="font-medium">{item.capacity}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-xs text-muted-foreground mt-4 pt-2 border-t">
                        <span>Source: {item.source_portal}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
