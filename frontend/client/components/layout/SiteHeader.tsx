import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MapPin, Stethoscope, Pill, Hospital } from "lucide-react";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/map", label: "Map" },
  { to: "/login", label: "Login" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-extrabold text-xl">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <MapPin className="h-4 w-4" />
          </span>
          <span>MediLocate</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                cn(
                  "text-sm font-medium text-muted-foreground hover:text-foreground transition-colors",
                  isActive && "text-foreground",
                )
              }
              end
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link to="/map">
              <Hospital className="mr-2" /> Explore Care
            </Link>
          </Button>
          <Button asChild>
            <Link to="/map">
              <Stethoscope className="mr-2" /> Find Nearby
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
