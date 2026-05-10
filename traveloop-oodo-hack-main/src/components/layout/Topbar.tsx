import { Bell, Moon, Search, Sun } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "@/hooks/use-theme";
import { Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";

export function Topbar() {
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/70 px-4 backdrop-blur-xl md:px-6">
      <SidebarTrigger className="rounded-lg" />
      <div className="relative ml-1 hidden flex-1 max-w-xl md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search destinations, trips, activities…"
          className="h-10 rounded-xl border-transparent bg-muted/60 pl-10 focus-visible:bg-background"
        />
      </div>
      <div className="ml-auto flex items-center gap-1.5">
        <Button variant="ghost" size="icon" onClick={toggle} className="rounded-lg" aria-label="Toggle theme">
          {theme === "dark" ? <Sun className="h-[1.1rem] w-[1.1rem]" /> : <Moon className="h-[1.1rem] w-[1.1rem]" />}
        </Button>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative rounded-lg" aria-label="Notifications">
              <Bell className="h-[1.1rem] w-[1.1rem]" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80">
            <div className="mb-2 flex items-center justify-between">
              <h4 className="font-medium">Notifications</h4>
              <Badge variant="secondary">3 new</Badge>
            </div>
            <div className="space-y-2 text-sm">
              <div className="rounded-lg border p-3"><div className="font-medium">Flight check-in opens tomorrow</div><div className="text-muted-foreground">Greek Islands Escape</div></div>
              <div className="rounded-lg border p-3"><div className="font-medium">Hotel confirmed in Oia</div><div className="text-muted-foreground">Canaves Oia · Jun 17</div></div>
              <div className="rounded-lg border p-3"><div className="font-medium">Mia added a note to your trip</div><div className="text-muted-foreground">2h ago</div></div>
            </div>
          </PopoverContent>
        </Popover>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-1 rounded-full ring-2 ring-transparent transition hover:ring-primary/30">
              <Avatar className="h-9 w-9">
                <AvatarImage src="https://i.pravatar.cc/80?img=47" alt="Profile" />
                <AvatarFallback>EX</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="font-medium">Alex Rivers</div>
              <div className="text-xs text-muted-foreground">alex@traveloop.com</div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild><Link to="/profile">Profile</Link></DropdownMenuItem>
            <DropdownMenuItem asChild><Link to="/settings">Settings</Link></DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild><Link to="/login">Sign out</Link></DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
