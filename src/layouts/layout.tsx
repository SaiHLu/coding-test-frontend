import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router";
import { Button } from "@/components/ui/button";
import {
  Home,
  ChevronLeft,
  ChevronRight,
  GroupIcon,
  Trash2Icon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const Layout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const titleName = (() => {
    return location.pathname === "/"
      ? "Dashboard"
      : location.pathname.slice(1).charAt(0).toUpperCase() +
          location.pathname.slice(2);
  })();

  const sidebarItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: GroupIcon, label: "Company", href: "/company" },
    { icon: Trash2Icon, label: "Waste", href: "/waste" },
  ];

  return (
    <div className="flex bg-background h-screen">
      {/* Sidebar */}
      <div
        className={cn(
          "flex flex-col bg-card border-r border-border transition-all duration-300 ease-in-out",
          isCollapsed ? "w-16" : "w-64"
        )}
      >
        {/* Sidebar Header */}
        <div className="flex justify-between items-center p-4 border-b border-border">
          {!isCollapsed && (
            <h2 className="font-semibold text-foreground text-lg">Menu</h2>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            className="ml-auto"
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </Button>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {sidebarItems.map((item) => (
              <li key={item.href}>
                <Link to={item.href}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "justify-start w-full text-left",
                      isCollapsed ? "px-2" : "px-4"
                    )}
                  >
                    <item.icon className="w-4 h-4 shrink-0" />
                    {!isCollapsed && (
                      <span className="ml-3 truncate">{item.label}</span>
                    )}
                  </Button>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Header */}
        <header className="bg-card p-4 border-b border-border">
          <div className="flex justify-between items-center">
            <h1 className="font-semibold text-foreground text-xl">
              {titleName}
            </h1>
            <div className="flex items-center space-x-2">
              {/* You can add additional header items here */}
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 bg-background p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
