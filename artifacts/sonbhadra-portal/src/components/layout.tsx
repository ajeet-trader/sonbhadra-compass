import React from "react";
import { Link, useLocation } from "wouter";
import { 
  Building2, 
  Users, 
  MapPin, 
  AlertTriangle, 
  MessageSquareWarning, 
  BotMessageSquare, 
  Database,
  LayoutDashboard,
  Menu,
  BarChart3,
  FileText,
  Map
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { title: "Overview", href: "/", icon: LayoutDashboard },
  { title: "Governance", href: "/governance", icon: Building2 },
  { title: "Representatives", href: "/representatives", icon: Users },
  { title: "Projects", href: "/projects", icon: MapPin },
  { title: "Risk Dashboard", href: "/risk-dashboard", icon: AlertTriangle },
  { title: "Budget Analysis", href: "/budget-analysis", icon: BarChart3 },
  { title: "Block Statistics", href: "/block-stats", icon: Map },
  { title: "Infrastructure", href: "/infrastructure", icon: Building2 },
  { title: "Complaints", href: "/complaints", icon: MessageSquareWarning },
  { title: "AI Assistant", href: "/ai-assistant", icon: BotMessageSquare },
  { title: "RTI Guide", href: "/rti-guide", icon: FileText },
  { title: "Data Sources", href: "/datasources", icon: Database },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="text-primary" data-testid="text-portal-name">Sonbhadra Transparency Portal</span>
        </Link>
      </div>
      <div className="flex-1 overflow-auto py-2">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                data-testid={`link-nav-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all ${
                  isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.title}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="mt-auto p-4 border-t">
        <p className="text-xs text-muted-foreground text-center" data-testid="text-disclaimer">
          Civic transparency portal using publicly available data. Not an official government website.
        </p>
      </div>
    </div>
  );

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <SidebarContent />
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6 md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="shrink-0 md:hidden" data-testid="button-mobile-menu">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0">
              <SidebarContent />
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1">
            <span className="font-semibold text-primary">Sonbhadra Portal</span>
          </div>
        </header>
        <main className="flex flex-1 flex-col p-4 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
