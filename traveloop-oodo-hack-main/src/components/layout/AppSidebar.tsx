import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, Map, PlusCircle, Route, Compass, Sparkles,
  Wallet, ListChecks, BookHeart, User, Settings, Plane, Wand2,
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from "@/components/ui/sidebar";

const main = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "My Trips", url: "/trips", icon: Map },
  { title: "Create Trip", url: "/trips/new", icon: PlusCircle },
  { title: "AI Planner", url: "/ai-planner", icon: Wand2 },
  { title: "Itinerary Builder", url: "/builder", icon: Route },
];
const explore = [
  { title: "Explore Cities", url: "/explore", icon: Compass },
  { title: "Activities", url: "/activities", icon: Sparkles },
];
const tools = [
  { title: "Budget", url: "/budget", icon: Wallet },
  { title: "Packing List", url: "/packing", icon: ListChecks },
  { title: "Journal", url: "/journal", icon: BookHeart },
];
const account = [
  { title: "Profile", url: "/profile", icon: User },
  { title: "Settings", url: "/settings", icon: Settings },
];

function Group({ label, items, currentPath, collapsed }: {
  label: string; items: typeof main; currentPath: string; collapsed: boolean;
}) {
  return (
    <SidebarGroup>
      {!collapsed && <SidebarGroupLabel className="text-[0.7rem] uppercase tracking-widest">{label}</SidebarGroupLabel>}
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((it) => {
            const active = currentPath === it.url || (it.url !== "/dashboard" && currentPath.startsWith(it.url));
            return (
              <SidebarMenuItem key={it.url}>
                <SidebarMenuButton
                  asChild
                  isActive={active}
                  className="data-[active=true]:bg-primary/10 data-[active=true]:text-primary data-[active=true]:font-medium rounded-xl h-10"
                >
                  <Link to={it.url}>
                    <it.icon className="h-[1.05rem] w-[1.05rem]" />
                    <span>{it.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const currentPath = useRouterState({ select: (r) => r.location.pathname });

  return (
    <Sidebar collapsible="icon" className="border-r">
      <SidebarHeader className="px-3 py-4">
        <Link to="/dashboard" className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-xl gradient-ocean shadow-glow">
            <Plane className="h-4 w-4 text-primary-foreground -rotate-45" />
          </div>
          {!collapsed && (
            <div className="leading-tight">
              <div className="font-display text-lg font-semibold">Traveloop</div>
              <div className="text-[0.7rem] text-muted-foreground">Plan. Explore. Wander.</div>
            </div>
          )}
        </Link>
      </SidebarHeader>
      <SidebarContent className="scrollbar-thin">
        <Group label="Plan" items={main} currentPath={currentPath} collapsed={collapsed} />
        <Group label="Discover" items={explore} currentPath={currentPath} collapsed={collapsed} />
        <Group label="Tools" items={tools} currentPath={currentPath} collapsed={collapsed} />
        <Group label="Account" items={account} currentPath={currentPath} collapsed={collapsed} />
      </SidebarContent>
    </Sidebar>
  );
}
