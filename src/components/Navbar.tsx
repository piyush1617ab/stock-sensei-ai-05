import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Sun,
  Moon,
  Bell,
  LogOut,
  User as UserIcon,
  Briefcase,
  Heart,
  TrendingUp,
  ChevronDown,
  Bot,
  BarChart2,
  Layers,
  Cpu,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useAlerts } from "@/hooks/useAlerts";
import { SearchBar } from "./SearchBar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const MAIN_NAV_LINKS = [
  { to: "/", label: "Markets", end: true },
  { to: "/technicals", label: "Technicals" },
  { to: "/quant", label: "Quant" },
  { to: "/news", label: "News" },
  { to: "/learn", label: "Learn" },
];

export function Navbar() {
  const { user, signOut } = useAuth();
  const { theme, toggle } = useTheme();
  const { alerts } = useAlerts();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const triggeredCount = alerts.filter((a) => a.triggered).length;

  const initial = (user?.user_metadata?.name?.[0] || user?.email?.[0] || "U").toUpperCase();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 lg:px-6">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <TrendingUp className="h-4 w-4" />
          </div>
          <span className="text-sm font-bold tracking-tight text-foreground flex items-center gap-1.5">
            TradeSense
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block" />
          </span>
        </Link>

        {/* Primary Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {MAIN_NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `rounded-md px-2.5 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? "bg-accent text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/60"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}

          {/* More Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-accent/60 transition">
                More <ChevronDown size={12} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48 rounded-md border border-border bg-popover shadow-md">
              <DropdownMenuItem onClick={() => navigate("/advanced")} className="cursor-pointer text-xs">
                <Cpu size={14} className="mr-2 text-muted-foreground" /> V4 ML & Portfolio
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate("/chatbot")} className="cursor-pointer text-xs">
                <Bot size={14} className="mr-2 text-muted-foreground" /> AI Tutor
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate("/compare")} className="cursor-pointer text-xs">
                <BarChart2 size={14} className="mr-2 text-muted-foreground" /> Compare
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate("/sectors")} className="cursor-pointer text-xs">
                <Layers size={14} className="mr-2 text-muted-foreground" /> Sectors
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {user && (
            <NavLink
              to="/portfolio"
              className={({ isActive }) =>
                `rounded-md px-2.5 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? "bg-accent text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/60"
                }`
              }
            >
              Portfolio
            </NavLink>
          )}
        </nav>

        {/* Search */}
        <div className="ml-auto hidden md:block w-64 lg:w-72">
          <SearchBar size="compact" placeholder="Search ticker (e.g. RELIANCE)..." />
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={toggle}
            className="hidden md:flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card hover:bg-accent text-foreground transition"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          {user && (
            <Link
              to="/profile"
              className="hidden md:flex relative h-8 w-8 items-center justify-center rounded-md border border-border bg-card hover:bg-accent text-foreground transition"
              aria-label="Notifications"
            >
              <Bell size={14} />
              {triggeredCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-3.5 min-w-[14px] items-center justify-center rounded bg-danger px-0.5 text-[9px] font-bold text-white">
                  {triggeredCount}
                </span>
              )}
            </Link>
          )}

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="hidden md:flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground text-xs font-semibold">
                  {initial}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 rounded-md border border-border bg-popover shadow-md">
                <DropdownMenuItem onClick={() => navigate("/profile")} className="cursor-pointer text-xs">
                  <UserIcon size={14} className="mr-2 text-muted-foreground" /> Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/portfolio")} className="cursor-pointer text-xs">
                  <Briefcase size={14} className="mr-2 text-muted-foreground" /> Portfolio
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/watchlist")} className="cursor-pointer text-xs">
                  <Heart size={14} className="mr-2 text-muted-foreground" /> Watchlist
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => { signOut(); navigate("/"); }} className="cursor-pointer text-xs text-danger focus:text-danger">
                  <LogOut size={14} className="mr-2" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              to="/login"
              className="hidden md:flex items-center justify-center bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-3 py-1.5 text-xs font-semibold transition"
            >
              Sign in
            </Link>
          )}

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden h-8 w-8 flex items-center justify-center rounded-md border border-border bg-card text-foreground"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="px-4 py-3 space-y-3">
            <SearchBar size="compact" placeholder="Search ticker..." />
            <nav className="flex flex-col gap-0.5">
              {MAIN_NAV_LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-xs font-medium ${
                      isActive ? "bg-accent text-foreground font-semibold" : "text-muted-foreground hover:bg-accent/60"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <NavLink
                to="/advanced"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-xs font-medium ${
                    isActive ? "bg-accent text-foreground font-semibold" : "text-muted-foreground hover:bg-accent/60"
                  }`
                }
              >
                V4 ML & Portfolio
              </NavLink>
              <NavLink
                to="/chatbot"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-xs font-medium ${
                    isActive ? "bg-accent text-foreground font-semibold" : "text-muted-foreground hover:bg-accent/60"
                  }`
                }
              >
                AI Tutor
              </NavLink>
              <NavLink
                to="/compare"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-xs font-medium ${
                    isActive ? "bg-accent text-foreground font-semibold" : "text-muted-foreground hover:bg-accent/60"
                  }`
                }
              >
                Compare
              </NavLink>
              <NavLink
                to="/sectors"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-xs font-medium ${
                    isActive ? "bg-accent text-foreground font-semibold" : "text-muted-foreground hover:bg-accent/60"
                  }`
                }
              >
                Sectors
              </NavLink>

              {user && (
                <>
                  <NavLink
                    to="/portfolio"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-md px-3 py-2 text-xs font-medium ${
                        isActive ? "bg-accent text-foreground font-semibold" : "text-muted-foreground hover:bg-accent/60"
                      }`
                    }
                  >
                    Portfolio
                  </NavLink>
                  <NavLink
                    to="/watchlist"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-md px-3 py-2 text-xs font-medium ${
                        isActive ? "bg-accent text-foreground font-semibold" : "text-muted-foreground hover:bg-accent/60"
                      }`
                    }
                  >
                    Watchlist
                  </NavLink>
                  <NavLink
                    to="/profile"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-md px-3 py-2 text-xs font-medium ${
                        isActive ? "bg-accent text-foreground font-semibold" : "text-muted-foreground hover:bg-accent/60"
                      }`
                    }
                  >
                    Profile
                  </NavLink>
                </>
              )}
            </nav>

            <div className="flex items-center gap-2 pt-2 border-t border-border">
              <button
                onClick={toggle}
                className="flex-1 rounded-md border border-border bg-card px-3 py-1.5 text-xs flex items-center justify-center gap-1.5 text-foreground"
              >
                {theme === "dark" ? <><Sun size={13} /> Light</> : <><Moon size={13} /> Dark</>}
              </button>
              {user ? (
                <button
                  onClick={() => { signOut(); navigate("/"); setMobileOpen(false); }}
                  className="flex-1 rounded-md border border-border bg-card px-3 py-1.5 text-xs flex items-center justify-center gap-1.5 text-foreground"
                >
                  <LogOut size={13} /> Sign out
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 bg-primary text-primary-foreground rounded-md px-3 py-1.5 text-xs font-semibold text-center"
                >
                  Sign in
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
