import { Link, useLocation } from "wouter";
import { GraduationCap } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();

  const isActive = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="text-primary-foreground text-sm" size={16} />
            </div>
            <h1 className="text-xl font-semibold text-foreground">School Management</h1>
          </div>
          <nav className="flex space-x-1">
            <Link href="/add-school">
              <button 
                data-testid="nav-add-school"
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground ${
                  isActive("/add-school") ? "bg-accent text-accent-foreground" : ""
                }`}
              >
                Add School
              </button>
            </Link>
            <Link href="/">
              <button 
                data-testid="nav-view-schools"
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground ${
                  isActive("/") || isActive("/schools") ? "bg-accent text-accent-foreground" : ""
                }`}
              >
                View Schools
              </button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
