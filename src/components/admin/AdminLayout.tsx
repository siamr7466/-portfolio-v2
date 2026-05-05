import { useState, useEffect } from "react";
import { useNavigate, Link, Outlet, useLocation } from "react-router-dom";
import { LayoutDashboard, Briefcase, Settings, LogOut, Terminal, Home } from "lucide-react";

export default function AdminLayout() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/");
  };

  if (!isAuthenticated) return null;

  const navItems = [
    { label: "Projects", path: "/admin", icon: LayoutDashboard },
    { label: "History", path: "/admin/experience", icon: Briefcase },
    { label: "Config", path: "/admin/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Top Bar / Brand */}
      <header className="sticky top-0 z-40 bg-bg/80 backdrop-blur-md border-b border-border-subtle p-4 md:p-6 flex justify-between items-center">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-8 h-8 md:w-10 md:h-10 border border-accent-red flex items-center justify-center rounded-lg">
            <Terminal className="w-5 h-5 md:w-6 md:h-6 text-accent-red" />
          </div>
          <div>
             <h1 className="font-bold uppercase tracking-tighter text-sm md:text-lg leading-none">System Control</h1>
             <span className="hidden xs:block text-[8px] md:text-[10px] text-secondary uppercase font-mono tracking-widest mt-1">Authorization Active</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3 md:gap-4">
          <Link to="/" className="hidden md:flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-secondary hover:text-ink transition-colors">
            <Home className="w-3 h-3" /> View Site
          </Link>
          <button 
            onClick={handleLogout}
            className="px-3 md:px-6 py-2 border border-accent-red text-accent-red rounded-lg transition-colors text-[9px] md:text-[10px] uppercase font-bold tracking-widest"
          >
            <span className="md:hidden">Exit</span>
            <span className="hidden md:inline">Terminal.Exit()</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 pb-32 md:pb-40">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-bg border-t border-border-subtle px-6 py-4 md:py-6 flex justify-around items-center backdrop-blur-lg">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-1 transition-all ${
                isActive ? "text-accent-red scale-110" : "text-secondary hover:text-ink"
              }`}
            >
              <Icon className={`w-6 h-6 ${isActive ? "text-accent-red" : "text-secondary"}`} />
              <span className={`text-[9px] uppercase font-bold tracking-widest ${isActive ? "opacity-100" : "opacity-0"}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
        <Link to="/" className="md:hidden flex flex-col items-center gap-1 text-secondary">
          <Home className="w-6 h-6" />
          <span className="text-[9px] uppercase font-bold tracking-widest opacity-0">Site</span>
        </Link>
      </nav>
    </div>
  );
}
