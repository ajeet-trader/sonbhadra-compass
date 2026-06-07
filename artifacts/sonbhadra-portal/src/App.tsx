import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Governance from "@/pages/governance";
import Representatives from "@/pages/representatives";
import Projects from "@/pages/projects";
import ProjectDetail from "@/pages/project-detail";
import ProjectReport from "@/pages/project-report";
import RiskDashboard from "@/pages/risk-dashboard";
import Infrastructure from "@/pages/infrastructure";
import Complaints from "@/pages/complaints";
import AIAssistant from "@/pages/ai-assistant";
import DataSources from "@/pages/datasources";
import BudgetAnalysis from "@/pages/budget-analysis";
import RTIGuide from "@/pages/rti-guide";
import BlockStats from "@/pages/block-stats";
import About from "@/pages/about";
import Tourism from "@/pages/tourism";
import Economy from "@/pages/economy";
import DistrictMap from "@/pages/district-map";
import SchemeAnalytics from "@/pages/scheme-analytics";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/governance" component={Governance} />
        <Route path="/representatives" component={Representatives} />
        <Route path="/projects" component={Projects} />
        <Route path="/projects/:id/report" component={ProjectReport} />
        <Route path="/projects/:id" component={ProjectDetail} />
        <Route path="/risk-dashboard" component={RiskDashboard} />
        <Route path="/infrastructure" component={Infrastructure} />
        <Route path="/complaints" component={Complaints} />
        <Route path="/ai-assistant" component={AIAssistant} />
        <Route path="/datasources" component={DataSources} />
        <Route path="/budget-analysis" component={BudgetAnalysis} />
        <Route path="/rti-guide" component={RTIGuide} />
        <Route path="/block-stats" component={BlockStats} />
        <Route path="/about" component={About} />
        <Route path="/tourism" component={Tourism} />
        <Route path="/economy" component={Economy} />
        <Route path="/map" component={DistrictMap} />
        <Route path="/scheme-analytics" component={SchemeAnalytics} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
